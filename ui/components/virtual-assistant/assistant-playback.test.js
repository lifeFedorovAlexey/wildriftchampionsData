import assert from "node:assert/strict";
import { test } from "node:test";
import { assistantPlayback, chooseDanceIndex, initialPlayback, newsPreviewDelay, NEWS_PREVIEW_MS } from "./assistant-playback.js";

function step(state, type, details = {}) {
  return assistantPlayback(state, { type, ...details });
}

const boundary = (state) => step(state, "boundary", { playbackId: state.playbackId });
const prepare = (state) => step(state, "prepared", { pending: state.pending });
const dance = (state) => step(state, "dance", { clipCount: 7, randomValue: 0 });
const close = (state) => step(state, "close", { reduceMotion: false });

test("a cold dance waits for preload and the next real idle boundary", () => {
  const queued = dance(initialPlayback());
  assert.strictEqual(boundary(queued), queued);
  const firstDance = boundary(prepare(queued));
  assert.equal(firstDance.phase, "dance");
  assert.equal(firstDance.danceIndex, 0);
});

test("repeat clicks neither queue nor restart a dance until it finishes", () => {
  const queued = dance(initialPlayback());
  assert.strictEqual(dance(queued), queued);
  const firstDance = boundary(prepare(queued));
  assert.strictEqual(dance(firstDance), firstDance);
  const idle = boundary(firstDance);
  assert.equal(idle.phase, "idle");
  assert.equal(idle.pending, null);
  assert.strictEqual(step(idle, "boundary", { playbackId: firstDance.playbackId }), idle);
  assert.equal(boundary(prepare(dance(idle))).danceIndex, 1);
});

test("manual restore queues a dance; automatic restore leaves Lux idle", () => {
  const hidden = step(initialPlayback(), "minimize");
  assert.equal(step(hidden, "restore").pending, null);
  const manual = step(hidden, "restore", { dance: { type: "dance", clipCount: 7, randomValue: 0 } });
  assert.equal(boundary(prepare(manual)).phase, "dance");
});

test("news preview opens after 48 hours and stays closed after its five-second display", () => {
  const now = Date.parse("2026-12-10T09:00:00Z");
  const twoDays = 48 * 60 * 60 * 1000;
  assert.equal(newsPreviewDelay(`closed:${now - twoDays + 1}`, now), 1);
  assert.equal(newsPreviewDelay(`closed:${now - twoDays}`, now), 0);
  assert.equal(newsPreviewDelay(`closed:${now - twoDays - 1}`, now), 0);
  assert.equal(newsPreviewDelay("preview-dismissed", now + 3 * twoDays), null);
  assert.equal(newsPreviewDelay("0", now), null);
  assert.equal(newsPreviewDelay("1", now), 0);
  assert.equal(newsPreviewDelay(null, now), 0);
  assert.equal(NEWS_PREVIEW_MS, 5000);
});

test("closing supersedes a queued dance and plays once after idle", () => {
  const firstDance = boundary(prepare(dance(initialPlayback())));
  const laterDance = dance(initialPlayback());
  const closingRequested = close(firstDance);
  assert.equal(closingRequested.pending.kind, "close");
  const replaced = close(laterDance);
  assert.equal(replaced.pending.kind, "close");
  assert.strictEqual(step(replaced, "prepared", { pending: laterDance.pending }), replaced);
  const idle = boundary(prepare(closingRequested));
  assert.equal(idle.phase, "idle");
  const dismissing = boundary(idle);
  assert.equal(dismissing.phase, "closing");
  assert.equal(boundary(dismissing).phase, "minimized");
});

test("rapid repeat close or reduced motion bypasses animation", () => {
  const idle = initialPlayback();
  assert.equal(close(close(idle)).phase, "minimized");
  assert.equal(step(idle, "close", { reduceMotion: true }).phase, "minimized");
  assert.equal(step(close(idle), "pause").phase, "minimized");
  assert.equal(step(boundary(prepare(dance(idle))), "pause").phase, "idle");
  assert.equal(step(close(close(idle)), "restore").phase, "idle");
});

test("random choice can reach all seven dances but never immediately repeats", () => {
  const possible = Array.from({ length: 7 }, (_, index) => chooseDanceIndex(7, undefined, (index + 0.5) / 7));
  assert.deepEqual(possible, [0, 1, 2, 3, 4, 5, 6]);
  const next = Array.from({ length: 6 }, (_, index) => chooseDanceIndex(7, 3, (index + 0.5) / 6));
  assert.deepEqual(next, [0, 1, 2, 4, 5, 6]);
});

test("background pause abandons queued dance and keeps the last dance excluded on resume", () => {
  const playing = boundary(prepare(dance(initialPlayback())));
  const queued = dance(playing);
  const paused = step(queued, "pause");
  assert.equal(paused.phase, "idle");
  assert.equal(paused.pending, null);
  assert.equal(boundary(prepare(dance(paused))).danceIndex, 1);
});

test("seven randomly selected dances exhaust the full set before a new cycle starts", () => {
  let state = initialPlayback();
  const dances = [];
  for (let i = 0; i < 8; i += 1) {
    const playing = boundary(prepare(dance(state)));
    dances.push(playing.danceIndex);
    state = boundary(playing);
  }
  assert.equal(new Set(dances.slice(0, 7)).size, 7);
  assert.notEqual(dances[6], dances[7]);
});
