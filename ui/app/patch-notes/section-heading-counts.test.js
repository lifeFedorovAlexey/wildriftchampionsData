import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getPatchReview } from "./patch-reviews.ts";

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

test("7.3i links both INQ reviews and keeps the previous patch separate", () => {
  const review = getPatchReview("7.3i");
  assert.equal(review.provider, "Rutube");
  assert.equal(review.url, "https://rutube.ru/video/dfcb45746bbf7264ffb29271e82a20bc/");
  assert.equal(review.thumbnail, "https://pic.rtbcdn.ru/video/2026-12-23/28/e0/28e00c987ac9d9fc725db359004a2e52.jpg");
  assert.equal(review.alternateUrl, "https://youtu.be/-rI3pdzU7ZA");

  const previous = getPatchReview("7.3h");
  assert.equal(previous.url, "https://rutube.ru/video/ec2a44f340327b8355c59f1dfdfca852/");
  assert.equal(previous.alternateUrl, "https://youtu.be/kIO2JD5gXpw");
});
