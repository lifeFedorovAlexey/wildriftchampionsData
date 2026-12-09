import assert from "node:assert/strict";
import { test } from "node:test";
import { assistantPlayback, chooseDanceIndex, initialPlayback, quietIdleDelay } from "./assistant-playback.js";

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

test("a second dance returns to idle first and no stale timer can cut in", () => {
  const firstDance = boundary(prepare(dance(initialPlayback())));
  const queued = prepare(dance(firstDance));
  const idle = boundary(queued);
  assert.equal(idle.phase, "idle");
  assert.strictEqual(step(idle, "boundary", { playbackId: queued.playbackId }), idle);
  const secondDance = boundary(idle);
  assert.equal(secondDance.phase, "dance");
  assert.equal(secondDance.danceIndex, 1);
});

test("closing supersedes a queued dance and plays once after idle", () => {
  const firstDance = boundary(prepare(dance(initialPlayback())));
  const laterDance = dance(firstDance);
  const closingRequested = close(laterDance);
  assert.equal(closingRequested.pending.kind, "close");
  assert.strictEqual(step(closingRequested, "prepared", { pending: laterDance.pending }), closingRequested);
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
  assert.equal(quietIdleDelay(0), 7000);
  assert.ok(quietIdleDelay(0.9999) < 14000);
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
