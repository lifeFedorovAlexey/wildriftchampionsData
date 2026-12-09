import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync(new URL("./[version]/page.tsx", import.meta.url), "utf8");
const styles = readFileSync(new URL("./patch-notes.module.css", import.meta.url), "utf8");
const opinions = readFileSync(new URL("./[version]/PatchCreatorOpinions.tsx", import.meta.url), "utf8");

test("patch change headings keep icons and titles without decorative numeric pills", () => {
  assert.match(page, /<span className={styles\.groupIcon} aria-hidden="true">\{group\.icon\}<\/span>/);
  assert.match(page, /<h3>\{group\.title\}<\/h3>/);
  assert.doesNotMatch(page, /groupCount/);
  assert.doesNotMatch(styles, /\.groupCount\s*\{/);
  assert.match(page, /title: "Изменения предметов", icon: "⚙"/);
  assert.match(page, /title: "Изменения чемпионов", icon: "⚙"/);
});

test("patch summary, detail disclosures, and creator opinion counts stay intact", () => {
  assert.match(page, /<p>\{entitiesChanged\} объектов · \{statsChanged\} точных изменений характеристик<\/p>/);
  assert.match(page, /<details className={styles\.moreSystemDetails}>\s*<summary>Ещё \{detailGroup\.details\.length - 1\}<\/summary>/);
  assert.match(opinions, /entries\.map\(\(\{ author, opinion, sourceUrl/);
  assert.doesNotMatch(opinions, /groupCount/);
});
