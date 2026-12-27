import test from "node:test";
import assert from "node:assert/strict";
import {groupHistory} from "./refresh-public-stats.mjs";

const row={date:"2026-12-23",slug:"ksante",cnHeroId:"10152",rank:"king",lane:"top",position:2,winRate:51.45,pickRate:7.52,banRate:21.63,strengthLevel:1};
test("published history preserves exact dates and values; equal duplicates collapse",()=>{
  const groups=groupHistory({count:2,items:[row,{...row}]},"2026-12-18","2026-12-23");
  assert.equal(groups.size,1);
  const data=groups.get(row.date);
  assert.equal(data.size,1);
  assert.equal(data.get("ksante:king:top").win_rate,51.45);
});
test("unexpected date, invalid scope, conflicting values and count mismatch fail closed",()=>{
  for(const payload of [
    {count:1,items:[{...row,date:"2026-12-17"}]},
    {count:1,items:[{...row,rank:"unverified"}]},
    {count:2,items:[row,{...row,winRate:99}]},
    {count:999,items:[row]},
  ])assert.throws(()=>groupHistory(payload,"2026-12-18","2026-12-23"));
});
