import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

dotenv.config({ path: path.join(rootDir, ".env"), quiet: true });
dotenv.config({ path: path.join(rootDir, "wr-api", ".env"), quiet: true });
dotenv.config({ path: path.join(rootDir, "ui", ".env.local"), quiet: true });
dotenv.config({ path: path.join(rootDir, "ui", ".env"), quiet: true });

const [
  { updateChampions },
  dbModule,
  schemaModule,
  publicPoolModule,
  championIconsModule,
  objectStorageModule,
  cnHistoryImportModule,
] =
  await Promise.all([
    import(pathToFileURL(path.join(rootDir, "wr-api", "lib", "updateChampions.mjs")).href),
    import(pathToFileURL(path.join(rootDir, "wr-api", "db", "client.js")).href),
    import(pathToFileURL(path.join(rootDir, "wr-api", "db", "schema.js")).href),
    import(pathToFileURL(path.join(rootDir, "wr-api", "lib", "championPublicPool.mjs")).href),
    import(pathToFileURL(path.join(rootDir, "wr-api", "lib", "championIcons.mjs")).href),
    import(pathToFileURL(path.join(rootDir, "wr-api", "lib", "objectStorage.mjs")).href),
    import(pathToFileURL(path.join(rootDir, "wr-api", "scripts", "import-cn-history.mjs")).href),
  ]);

const { db, client } = dbModule;

const { champions } = schemaModule;
const { filterChampionsForPublicPool, summarizeChampionPublicPool } = publicPoolModule;
const { createChampionIconStore, buildIconStorageKey } = championIconsModule;
const { createObjectStorageClient, shouldUseS3PublicUrls } = objectStorageModule;
const { runCnHistoryImport } = cnHistoryImportModule;

function parseCliArgs(argv) {
  const options = {
    slugs: [],
    skipCnHistory: false,
  };

  for (const arg of argv.slice(2)) {
    if (arg === "--skip-cn-history") {
      options.skipCnHistory = true;
      continue;
    }

    if (arg.startsWith("--")) throw new Error(`Unknown option: ${arg}`);
    options.slugs.push(String(arg || "").trim());
  }

  options.slugs = options.slugs.filter(Boolean);

  if (options.slugs.length > 0 && !options.skipCnHistory) {
    options.skipCnHistory = true;
    options.autoSkippedCnHistory = true;
  }

  return options;
}

async function loadChampionRows() {
  return await db
    .select({
      slug: champions.slug,
      nameLocalizations: champions.nameLocalizations,
      icon: champions.icon,
    })
    .from(champions);
}

function buildChampionSyncPlan(championRows, requestedSlugs = []) {
  const requestedSlugSet = new Set(requestedSlugs);
  const publicChampionRows = filterChampionsForPublicPool(championRows);
  const publicSlugs = publicChampionRows
    .map((row) => String(row?.slug || "").trim())
    .filter(Boolean);

  return {
    slugs: requestedSlugs.length
      ? publicSlugs.filter((slug) => requestedSlugSet.has(slug))
      : publicSlugs,
    poolSummary: summarizeChampionPublicPool(championRows),
  };
}

async function runChampionIconSync({ championRows, requestedSlugs = [] }) {
  const requestedSlugSet = new Set(requestedSlugs);
  const publicChampionRows = filterChampionsForPublicPool(championRows);
  const sourceRows = requestedSlugs.length
    ? publicChampionRows.filter((row) => requestedSlugSet.has(String(row?.slug || "").trim()))
    : publicChampionRows;
  const iconRows = sourceRows.filter((row) => String(row?.icon || "").trim());

  const report = {
    total: iconRows.length,
    synced: 0,
    failed: 0,
    failedEntries: [],
    skipped: 0,
    mode: shouldUseS3PublicUrls(process.env) ? "s3" : "local",
  };

  console.log(`[champion-icons] start: champions=${iconRows.length} mode=${report.mode}`);

  const iconStore = await createChampionIconStore(process.env);
  const objectStorage = createObjectStorageClient(process.env);
  const verifyS3 = shouldUseS3PublicUrls(process.env) && objectStorage;

  if (!iconRows.length) {
    console.log("[champion-icons] done -> total=0 synced=0 failed=0 skipped=0");
    return report;
  }

  for (let index = 0; index < iconRows.length; index += 1) {
    const row = iconRows[index];
    const slug = String(row?.slug || "").trim();
    const sourceUrl = String(row?.icon || "").trim();

    if (!slug || !sourceUrl) {
      report.skipped += 1;
      continue;
    }

    try {
      await iconStore.mirror(slug, sourceUrl);

      if (verifyS3) {
        const storageKey = buildIconStorageKey(slug, sourceUrl);
        const exists = await objectStorage.objectExists(storageKey);
        if (!exists) {
          throw new Error(`S3 object missing after mirror: ${storageKey}`);
        }
      }

      report.synced += 1;

      if ((index + 1) % 25 === 0 || index + 1 === iconRows.length) {
        console.log(
          `[champion-icons] progress -> champions=${index + 1}/${iconRows.length} synced=${report.synced} failed=${report.failed}`,
        );
      }
    } catch (error) {
      report.failed += 1;
      report.failedEntries.push({
        slug,
        error: error instanceof Error ? error.message : String(error),
      });
      console.error(
        `[champion-icons] ${index + 1}/${iconRows.length} ${slug} -> failed | ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  console.log(
    `[champion-icons] done -> total=${report.total} synced=${report.synced} failed=${report.failed} skipped=${report.skipped}`,
  );

  return report;
}

async function main() {
  const options = parseCliArgs(process.argv);
  const startedAt = Date.now();

  if (options.autoSkippedCnHistory) {
    console.log(
      `[full-sync] auto-skip cn-history for targeted slugs: ${options.slugs.join(", ")}`,
    );
  }

  console.log("[full-sync] step=champions start");
  const championCatalog = await updateChampions();

  const championRows = await loadChampionRows();
  const syncPlan = buildChampionSyncPlan(championRows, options.slugs);
  console.log(
    `[full-sync] champion-pool -> total=${syncPlan.slugs.length} temporaryEnOnly=${syncPlan.poolSummary.temporaryEnOnly} excluded=${syncPlan.poolSummary.excluded}`,
  );

  const report = {
    startedAt: new Date().toISOString(),
    championCatalog,
    championIcons: null,
    cnHistory: null,
  };

  console.log("[full-sync] step=champion-icons start");
  report.championIcons = await runChampionIconSync({
    championRows,
    requestedSlugs: options.slugs.length ? syncPlan.slugs : [],
  });

  if (!options.skipCnHistory) {
    console.log("[full-sync] step=cn-history start");
    report.cnHistory = await runCnHistoryImport();
  }

  report.finishedAt = new Date().toISOString();
  report.elapsedMs = Date.now() - startedAt;

  console.log("[full-sync] report:");
  console.log(JSON.stringify(report, null, 2));

  if ((report.championIcons?.failed || 0) > 0) {
    process.exitCode = 1;
  }
}

try {
  await main();
} catch (error) {
  console.error("[full-sync] fatal error:", error);
  process.exitCode = 1;
} finally {
  try {
    await client.end({ timeout: 5 });
  } catch {}
}
