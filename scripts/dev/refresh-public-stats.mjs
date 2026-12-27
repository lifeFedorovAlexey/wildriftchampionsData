/** Refresh missing published statistics in the existing isolated dev database.
 * No production credentials, writes, new databases, or on-disk history copies.
 * Run: node scripts/dev/refresh-public-stats.mjs
 */
import { pathToFileURL } from "node:url";
import { readConfig, connectDatabase, verifyDatabase } from "./config.mjs";
const ORIGIN = "https://wildriftallstats.ru/public-data";
const RANKS = new Set(["overall", "diamondPlus", "masterPlus", "king", "peak"]);
const LANES = new Set(["top", "jungle", "mid", "adc", "support"]);
const DAY = 86400000;
const dateKey = (ms) => new Date(ms).toISOString().slice(0, 10);
const isDate = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)) && dateKey(Date.parse(v)) === v;
const finiteOrNull = (v) => v == null || typeof v === "number" && Number.isFinite(v);
const intOrNull = (v) => v == null || Number.isInteger(v);

async function publicJson(endpoint, params = {}) {
  const url = new URL(ORIGIN + "/api/" + endpoint);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const reply = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(60000), headers: { accept: "application/json" } });
  if (!reply.ok) throw new Error("Published stats HTTP " + reply.status);
  return reply.json();
}

export function groupHistory(payload, from, to) {
  if (!payload || !Array.isArray(payload.items) || payload.count !== payload.items.length)
    throw new Error("Published history count mismatch");
  const groups = new Map();
  for (const r of payload.items) {
    if (!isDate(r.date) || r.date < from || r.date > to || typeof r.slug !== "string" ||
      !/^[a-z0-9][a-z0-9'-]*$/.test(r.slug) || typeof r.cnHeroId !== "string" || !/^\d+$/.test(r.cnHeroId) ||
      !RANKS.has(r.rank) || !LANES.has(r.lane) || !intOrNull(r.position) ||
      !finiteOrNull(r.winRate) || !finiteOrNull(r.pickRate) || !finiteOrNull(r.banRate) || !intOrNull(r.strengthLevel)) {
      throw new Error("Invalid published history row");
    }
    const day = groups.get(r.date) ?? new Map();
    const key = [r.slug,r.rank,r.lane].join(":");
    const value = { date:r.date, slug:r.slug, cn_hero_id:r.cnHeroId, rank:r.rank, lane:r.lane, position:r.position ?? null,
      win_rate:r.winRate ?? null, pick_rate:r.pickRate ?? null, ban_rate:r.banRate ?? null, strength_level:r.strengthLevel ?? null };
    if (day.has(key) && JSON.stringify(day.get(key)) !== JSON.stringify(value)) throw new Error("Conflicting published rows: " + r.date + "/" + key);
    day.set(key,value); groups.set(r.date,day);
  }
  return groups;
}

export async function refreshPublicStats(config = readConfig(), {backfill = false} = {}) {
const sql=connectDatabase(config);
try {
  await verifyDatabase(sql);
  const [{last}]=await sql`select max(date)::text as last from champion_stats_history`;
  if (!isDate(last)) throw new Error("Expected existing dev history; refusing empty or invalid database");
  const source=await publicJson("updated-at");
  if (!isDate(source.statsDate) || !Number.isFinite(Date.parse(source.updatedAt))) throw new Error("Missing source date");
  console.log("dev_last="+last+" published_last="+source.statsDate);
  let imported=0,days=0;
  // Recent windows first: Week/Month become usable before optional historical backfill.
  const known = new Set((await sql`select distinct stats_date::text as date from champion_stats_snapshots where source='cnHistory' and status='completed'`).map(r=>r.date));
  const start = backfill ? Math.min(...[...known].filter(isDate).map(Date.parse)) : Date.parse(last)+DAY;
  if (!Number.isFinite(start)) throw new Error("No completed dev snapshot dates");
  for(let endMs=Date.parse(source.statsDate);endMs>=start;endMs-=7*DAY){
    const fromMs=Math.max(start,endMs-6*DAY);
    const missing=Array.from({length:Math.round((endMs-fromMs)/DAY)+1},(_,i)=>dateKey(fromMs+i*DAY)).some(date=>!known.has(date));
    if(!missing) continue;
    const from=dateKey(fromMs),to=dateKey(endMs);
    const groups=groupHistory(await publicJson("champion-history",{from,to}),from,to);
    for(const [date,rows] of [...groups].sort(([a],[b])=>a.localeCompare(b))){
      // Per-date transaction and advisory lock; never replace existing history.
      const inserted=await sql.begin(async q=>{
        await q`select pg_advisory_xact_lock(hashtext('wildrift-dev-public-stats-refresh'))`;
        const [existing]=await q`select count(*)::int as n from champion_stats_history where date=${date}::date`;
        const [snapshot]=await q`select count(*)::int as n from champion_stats_snapshots where stats_date=${date}::date and source='cnHistory'`;
        if(existing.n || snapshot.n) return 0;
        const values=[...rows.values()], championCount=new Set(values.map(r=>r.slug)).size;
        if(values.length<100||championCount<50) throw new Error("Unexpected incomplete published day "+date);
        const [{id}]=await q`insert into champion_stats_snapshots (source,stats_date,status,completed_at,row_count,matched_champion_count,metadata)
          values ('cnHistory',${date}::date,'completed',now(),${values.length},${championCount},${q.json({provenance:"published public history (dev preview only)",origin:ORIGIN,sourceStatsDate:source.statsDate,sourceUpdatedAt:source.updatedAt,importedAt:new Date().toISOString()})}) returning id`;
        for(let i=0;i<values.length;i+=500) {
          const batch=values.slice(i,i+500).map(r=>({snapshot_id:id,...r}));
          await q`insert into champion_stats_history ${q(batch)}`;
        }
        const [check]=await q`select count(*)::int as n from champion_stats_history where snapshot_id=${id}`;
        if(check.n!==values.length) throw new Error("Imported row count mismatch");
        return check.n;
      });
      if(inserted){imported+=inserted;days++;}
    }
    console.log("published_window="+from+".."+to+" verified_days="+groups.size+" cumulative_imported="+imported);
  }
  const [result]=await sql`select max(date)::text as latest,count(distinct date)::int as days,count(*)::int as rows from champion_stats_history`;
  if(result.latest!==source.statsDate) throw new Error("Latest published date still missing");
  const summary={imported,importedDays:days,...result}; console.log(JSON.stringify(summary)); return summary;
} finally { await sql.end({timeout:5}) }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await refreshPublicStats(readConfig(), {backfill:process.argv.includes("--backfill")});
}
