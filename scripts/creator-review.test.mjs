import test from "node:test";
import assert from "node:assert/strict";
import { roster, review, forGuide } from "./creator-review.mjs";
import data from "../research/cherkess.json" with { type: "json" };

test("one identity for Twitch and X, archived channels remain excluded", () => {
  assert.equal(new Set(roster.map(a => a.id)).size, roster.length);
  assert.ok(["inq","godiksan","rebengga","cherkess"].every(id => roster.some(a => a.id === id)));
  assert.ok(!roster.some(a => a.id === "lego"));
  assert.equal(roster.find(a => a.id === "cherkess").channels.length, 3);
  assert.equal(new Set(data.pendingVods).size, 19);
});
test("historical spreadsheet and replies retain provenance without duplicates", () => {
  assert.equal(review([data.sources[0]]).length, 60);
  assert.equal(review().length, 61);
  assert.deepEqual(review([...data.sources, ...data.sources]), review());
  assert.ok(review().every(row => row.needsWildRiftCheck && row.pick !== row.against &&
    row.evidence.every(e => e.version !== "v2")));
});
test("each pair is visible in both directions only on its own lane", () => {
  for (const row of review()) {
    assert.ok(forGuide(row.pick, row.lane).strongAgainst.some(r => r.against === row.against));
    assert.ok(forGuide(row.against, row.lane).weakAgainst.some(r => r.pick === row.pick));
  }
  assert.equal(forGuide("ambessa", "top").weakAgainst.find(r => r.pick === "renekton").evidence.length, 2);
  assert.equal(forGuide("ambessa", "jungle").weakAgainst.length, 0);
});

import { execFileSync } from "node:child_process";
import { chmodSync, mkdtempSync, writeFileSync, rmSync, existsSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

test("local VOD flow deduplicates, rejects other channels and reuses transcripts", t => {
  if (process.platform === "win32") return t.skip("POSIX test binaries");
  const dir = mkdtempSync(join(tmpdir(), "test-vod-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  function stub(cmd, code) {
    const file = join(dir, cmd);
    writeFileSync(file, "#!/usr/bin/env node\n" + code);
    chmodSync(file, 0o700);
  }
  stub("yt-dlp", `
    if (process.argv.includes("--flat-playlist")) console.log("v2971486641\\n123\\n123");
    else if (process.argv.includes("-J")) console.log(JSON.stringify({
      uploader: process.argv.at(-1).endsWith("123") ? "other" : "CherkessADC"
    }));`);
  stub("whisper", `require("node:fs").writeFileSync(process.argv[2].replace(".mp3", ".json"),
    JSON.stringify({segments: [{start: 1, end: 3, text: "test"}]}));`);
  const script = fileURLToPath(new URL("./cherkess-vod.mjs", import.meta.url));
  const run = (...args) => execFileSync(process.execPath, [script, ...args], {
    encoding: "utf8", stdio: "pipe", env: { ...process.env, HOME: dir, PATH: dir + ":" + process.env.PATH },
  }).trim();
  assert.equal(run().split("\n").length, 20);
  assert.throws(() => run("123"), /Unverified channel/);
  assert.throws(() => run("../bad"), /numeric/);
  const output = run("2971486641");
  assert.ok(existsSync(output));
  stub("yt-dlp", "process.exit(1)");
  assert.equal(run("2971486641"), output);
  assert.deepEqual(readdirSync(join(dir, ".cache/wr-creator-review/cherkess")), ["2971486641.json"]);
});
