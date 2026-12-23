import test from "node:test";
import assert from "node:assert/strict";
import { sections, activeSection, isCurrentPath } from "./site-navigation.js";

test("the header always shows all seven sections in order, including the quiz entry", () => {
  assert.deepEqual(sections.map((section) => section.label), [
    "Статистика чемпионов", "Тир-листы", "Графики", "Гайды", "Патчноуты", "Квизы", "Чат",
  ]);
  assert.equal(activeSection("/quizzes/12/play")?.label, "Квизы");
  assert.equal(activeSection("/me/chat")?.label, "Чат");
});

test("children select their parent without selecting adjacent routes", () => {
  for (const href of ["/tier-inq", "/tierlist", "/streamers/42"]) {
    assert.equal(activeSection(href)?.label, "Тир-листы");
  }
  for (const href of ["/picks-bans", "/trends"]) {
    assert.equal(activeSection(href)?.label, "Графики");
  }
  assert.equal(activeSection("/")?.href, "/");
  assert.equal(activeSection("/tierlists"), undefined);
  assert.equal(activeSection("/me"), undefined);
  assert.equal(isCurrentPath("/patch-notes/7.3", "/patch-notes"), true);
  assert.equal(isCurrentPath("/guides", "/"), false);
});
