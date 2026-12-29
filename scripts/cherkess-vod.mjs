// Local review only. Keep recordings and transcripts outside the checkout.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, mkdirSync, existsSync, renameSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import source from "../research/cherkess.json" with { type: "json" };

const [id] = process.argv.slice(2);
const run = (cmd, args) => execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore","pipe","inherit"] });
if (!id) {
  const live = run("yt-dlp", ["--ignore-config", "--flat-playlist", "--print", "id", source.channels[1]]);
  const ids = live.trim().split(/\s+/).map(x => x.replace(/^v/, "")).filter(x => /^\d+$/.test(x));
  if (!ids.length) throw new Error("No Twitch archive IDs returned. Retry discovery.");
  console.log([...new Set([...ids, ...source.pendingVods])].join("\n"));
} else {
  if (!/^\d+$/.test(id)) throw new Error("Expected a numeric Twitch VOD id");
  const dir = join(homedir(), ".cache", "wr-creator-review", source.id);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const output = join(dir, id + ".json");
  if (!existsSync(output)) {
    const work = mkdtempSync(join(dir, "vod-"));
    try {
      const url = "https://www.twitch.tv/videos/" + id;
      const info = JSON.parse(run("yt-dlp", ["--ignore-config", "-J", url]));
      if (info.uploader_id?.toLowerCase() !== "cherkessadc" &&
          info.uploader?.toLowerCase() !== "cherkessadc") throw new Error("Unverified channel");
      const base = join(work, id);
      run("yt-dlp", ["--ignore-config", "-f", "bestaudio/worst", "-x", "--audio-format", "mp3",
        "-o", base + ".%(ext)s", url]);
      run("whisper", [base + ".mp3", "--model", "medium", "--output_format", "json",
        "--verbose", "False", "--output_dir", work]);
      const result = JSON.parse(readFileSync(base + ".json", "utf8"));
      if (!result.segments?.some(s => s.text?.trim() && s.end > s.start)) throw new Error("No timed speech");
      renameSync(base + ".json", output);
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  }
  console.log(output);
}
