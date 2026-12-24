// Run against the local frontend: node scripts/check-role-icons.mjs [port]
import assert from "node:assert/strict";
import puppeteer from "puppeteer";
import { LANE_OPTIONS } from "../ui/lib/workflow-options.js";

const origin = "http://127.0.0.1:" + Number(process.argv[2] ?? 3300);
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.origin === origin || url.protocol === "data:") request.continue();
    else request.abort();
  });
  const assets = new Set();
  page.on("response", (response) => {
    if (response.ok()) assets.add(new URL(response.url()).pathname);
  });
  const response = await page.goto(origin + "/guides", { waitUntil: "networkidle2" });
  assert.equal(response.status(), 200);
  const selector = 'button[aria-pressed] > span[style*="/roles/"]';
  const icons = await page.$$(selector);
  assert.equal(icons.length, LANE_OPTIONS.length);
  for (const [i, { key }] of LANE_OPTIONS.entries()) {
    const layers = await icons[i].evaluate((icon) => [icon, icon.firstElementChild]
      .map((layer) => getComputedStyle(layer).backgroundImage));
    for (const [n, name] of ["base", "symbol"].entries()) {
      const path = "/roles/" + key + "-" + name + ".webp";
      assert.ok(assets.has(path) && layers[n].includes(path), path);
    }
  }
  const all = await page.$('button[aria-pressed="true"]');
  assert.equal(await all.$("span"), null);
  for (const width of [1440, 390, 360, 320]) {
    await page.setViewport({ width, height: 850 });
    const boxes = await Promise.all(icons.map((icon) => icon.boundingBox()));
    assert.ok(boxes.every((box) => box.x >= 0 && box.x + box.width <= width));
    assert.ok(boxes.every((box) => box.y === boxes[0].y), "wrapped roles at " + width);
    assert.ok(boxes.every((box, i) => !i || box.x >= boxes[i - 1].x + boxes[i - 1].width));
  }
  await page.setViewport({ width: 390, height: 850 });
  const symbol = await icons[1].$("span");
  const select = (index) => icons[index].evaluate((icon) => icon.parentElement.click());
  await icons[1].evaluate((icon) => { icon.parentElement.disabled = true; });
  await select(1);
  assert.equal(await all.evaluate((button) => button.ariaPressed), "true");
  await icons[1].evaluate((icon) => { icon.parentElement.disabled = false; });
  await select(1);
  await page.waitForFunction((element) => getComputedStyle(element).transform !== "none",
    { timeout: 2500 }, symbol);
  assert.equal(await symbol.evaluate((el) => el.closest("button").ariaPressed), "true");
  assert.notEqual(await symbol.evaluate((el) => getComputedStyle(el, "::after").animationName), "none");
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await select(3);
  await page.waitForFunction((icon) => icon.closest("button").ariaPressed === "true",
    { timeout: 2500 }, icons[3]);
  assert.equal(await icons[3].evaluate((icon) => icon.getAnimations({ subtree: true }).length), 0);
  await all.click();
  await page.waitForFunction((button) => button.ariaPressed === "true", { timeout: 2500 }, all);
} finally {
  await browser.close();
}
