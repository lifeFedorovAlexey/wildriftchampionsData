// Run against the local UI with populated stats: node scripts/check-noel.mjs 3017
import assert from "node:assert/strict";
import puppeteer from "puppeteer";

const origin = "http://127.0.0.1:" + Number(process.argv[2] ?? 3017);
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  let modelRequests = 0;
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" || msg.text().includes("Couldn't load texture")) errors.push(msg.text());
  });
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname.endsWith("noel.glb")) modelRequests++;
    if (url.origin === origin || url.protocol === "data:") request.continue();
    else request.abort();
  });
  const scene = (n) => '[data-noel="' + n + '"]';
  const motion = (value) => page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value }]);
  await motion("no-preference");
  for (const suffix of ["/", "/?noel=6"]) {
    await page.goto(origin + suffix, { waitUntil: "networkidle2" });
    assert.equal(await page.$("[data-noel]"), null);
  }
  assert.equal(modelRequests, 0);
  await motion("reduce");
  await page.goto(origin + "/?noel=2", { waitUntil: "networkidle2" });
  await page.waitForSelector(scene(0) + " img");
  assert.equal(modelRequests, 0);
  await motion("no-preference");
  await page.waitForSelector(scene(2));
  await page.waitForSelector(scene(3), { timeout: 18000 });
  const requests = modelRequests;
  for (const [i, width] of [320, 390, 759, 760, 1440].entries()) {
    await page.setViewport({ width, height: 850 });
    const noOverlap = await page.$eval("[data-noel]", (target) => {
      const rect = target.getBoundingClientRect();
      const others = document.querySelectorAll("main [data-snow]");
      return rect.width > 0 && rect.left >= 0 && rect.right <= innerWidth &&
        Array.from(others).every((other) => {
          const r = other.getBoundingClientRect();
          return rect.right <= r.left || rect.bottom <= r.top || rect.left >= r.right;
        });
    });
    assert.ok(noOverlap, "Noel overlaps the stats controls at " + width);
    await page.click("[data-noel]");
    await page.waitForSelector(scene((i + 3) % 5 + 1), { timeout: 2000 });
  }
  assert.equal(modelRequests, requests, "Switching scenes downloaded the GLB again");
  await page.click('[aria-label="Скрыть новогоднюю Люкс"]');
  await page.waitForSelector("[data-noel]", { hidden: true });
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
