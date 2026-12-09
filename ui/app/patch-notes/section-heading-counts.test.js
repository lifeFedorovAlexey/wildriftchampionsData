import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync(new URL("./[version]/page.tsx", import.meta.url), "utf8");
const styles = readFileSync(new URL("./patch-notes.module.css", import.meta.url), "utf8");
const opinions = readFileSync(new URL("./[version]/PatchCreatorOpinions.tsx", import.meta.url), "utf8");

test("patch section headings retain icons and titles without count pills", () => {
  assert.ok(page.includes('<span className={styles.groupIcon} aria-hidden="true">{group.icon}</span>'));
  assert.ok(page.includes("<h3>{group.title}</h3>"));
  assert.equal(page.includes("groupCount"), false);
  assert.equal(styles.includes(".groupCount"), false);
});

test("patch prose, disclosures, and creator opinion count remain available", () => {
  assert.ok(page.includes("<p>{entitiesChanged} объектов · {statsChanged} точных изменений характеристик</p>"));
  assert.ok(page.includes("<summary>Ещё {detailGroup.details.length - 1}</summary>"));
  assert.ok(opinions.includes("Показать все (${opinions.length})"));
});
