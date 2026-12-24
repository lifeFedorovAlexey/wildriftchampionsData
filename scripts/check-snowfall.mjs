// Run with the local stats frontend and API up: node scripts/check-snowfall.mjs 3017
import assert from "node:assert/strict";
import puppeteer from "puppeteer";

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
  await page.setViewport({ width: 1440, height: 800, hasTouch: true });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
  await page.goto(origin, { waitUntil: "networkidle2" });

  // Count opaque bank/fragment pixels, ignoring the translucent passing flakes.
  await page.evaluate(() => {
    window.snowPixels = (selector, offset = -7, height = 11) => {
      const layer = document.querySelector("canvas.snowfall");
      const rect = document.querySelector(selector).getBoundingClientRect();
      const { data } = layer.getContext("2d").getImageData(rect.left, rect.top + offset, rect.width, height);
      let count = 0;
      for (let i = 3; i < data.length; i += 4) if (data[i] > 225) count++;
      return count;
    };
  });
  const rank = 'button[title="Претендент"]';
  const other = 'button[title="Мастер"]';
  const medal = 'button[data-snow="medal"]:nth-child(2)';
  const waitForBank = (selector) => page.waitForFunction(
    (selector) => window.snowPixels(selector) > 40, { timeout: 5000 }, selector);
  const waitForClear = (selector) => page.waitForFunction(
    (selector) => window.snowPixels(selector) < 12, { timeout: 2500 }, selector);
  const pressed = (selector) => page.$eval(selector, (el) => el.ariaPressed === "true");

  await waitForBank(rank);
  await page.click(rank);
  await page.waitForFunction((selector) => window.snowPixels(selector, 12, 21) > 8,
    { timeout: 2000 }, rank);
  await waitForClear(rank);
  assert.ok(await pressed(rank), "Snow must not intercept the rank click");
  await waitForBank(other);
  await page.focus(other);
  await page.keyboard.press("Enter");
  await waitForClear(other);
  assert.ok(await pressed(other), "Keyboard activation should still change the filter");

  await page.setViewport({ width: 390, height: 844, hasTouch: true });
  await page.waitForFunction((selector) => window.snowPixels(selector, -4, 13) > 12, {}, medal);
  await page.tap(medal);
  await page.waitForFunction((selector) => window.snowPixels(selector, -4, 13) < 8, {}, medal);
  assert.ok(await pressed(medal), "Touch must switch the selected role");
  await page.waitForFunction((a, b) => window.snowPixels(a) + window.snowPixels(b) > 25,
    { timeout: 30000 }, rank, other);

  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.waitForFunction(() => document.querySelector("canvas.snowfall").width === 0);
  await page.click(rank);
  assert.ok(await pressed(rank));
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
  await waitForBank(rank);
} finally {
  await browser.close();
}
