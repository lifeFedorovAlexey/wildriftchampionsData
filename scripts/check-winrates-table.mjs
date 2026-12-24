// Run against a local frontend with populated winrates: node scripts/check-winrates-table.mjs [port]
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
  await page.goto(origin, { waitUntil: "networkidle2" });
  const sorters = 'main button[aria-label^="Сортировать по"]';
  const rows = 'main div[tabindex="0"]';
  assert.ok(await page.$(rows), "Expected populated champion stats");
  const glass = await page.$eval(rows, (row) => {
    const style = getComputedStyle(row);
    const wrap = getComputedStyle(row.parentElement);
    return wrap.backdropFilter.includes("blur(") && style.backgroundImage.includes("rgba(")
      && style.opacity === "1" && style.filter === "none";
  });
  assert.ok(glass, "Only the background behind the stats should be translucent and blurred");
  for (const width of [320, 360, 390, 625, 768, 1024, 1440]) {
    await page.setViewport({ width, height: 1100 });
    const fits = await page.$$eval(rows, (items) => items.every((row) => {
      const cells = Array.from(row.children).filter((cell) => cell.offsetWidth);
      return row.scrollWidth <= row.clientWidth &&
        cells.length === 6 &&
        cells.slice(-3).every((metric) => metric.scrollWidth <= metric.clientWidth);
    }));
    assert.ok(fits, "Clipped champion stats at " + width);
    const aligned = await page.$$eval(rows, (items) => [4, 5].every((index) => {
      const anchor = (row) => {
        const rect = row.children[index].lastElementChild.getBoundingClientRect();
        return innerWidth >= 1024 ? rect.right : rect.left + rect.width / 2;
      };
      return items.every((row) => Math.abs(anchor(row) - anchor(items[0])) < 1);
    }));
    assert.ok(aligned, "Missing history moved pick or ban values at " + width);
    const portraitsFit = await page.$$eval(rows, (items) => items.every((row) => {
      const portrait = row.children[1].querySelector(":scope > div");
      const frame = getComputedStyle(portrait);
      const diamond = getComputedStyle(portrait, "::after");
      const bottom = portrait.getBoundingClientRect().bottom - parseFloat(frame.borderBottomWidth)
        - parseFloat(diamond.bottom);
      const setting = getComputedStyle(portrait, "::before");
      return frame.backgroundImage.includes("gradient") && frame.overflow === "visible" &&
        parseFloat(frame.paddingTop) >= 1 && setting.content !== "none" &&
        parseFloat(setting.width) > parseFloat(diamond.width) &&
        diamond.content !== "none" && diamond.clipPath.startsWith("polygon") &&
        bottom > portrait.getBoundingClientRect().bottom && bottom < row.getBoundingClientRect().bottom;
    }));
    assert.ok(portraitsFit, "Missing or clipped portrait trim at " + width);
    const controls = await page.$$eval(sorters, (buttons) =>
      buttons.map((button) => button.scrollWidth <= button.clientWidth));
    assert.deepEqual(controls, [true, true, true, true], "Clipped sort buttons at " + width);
    const headerGap = await page.$eval(sorters, (sorter) => {
      const header = document.querySelector("header");
      window.scrollTo({ top: 360, behavior: "instant" });
      const gap = sorter.parentElement.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
      window.scrollTo({ top: 0, behavior: "instant" });
      return gap;
    });
    assert.ok(Math.abs(headerGap) < 1, "Sort controls detached from navigation at " + width);
  }

  const charts = await page.$$eval(rows, (items) => items.map((row) => {
    const hero = row.children[1];
    const svg = hero.querySelector("svg");
    const fill = svg?.querySelector("path")?.getAttribute("fill");
    return {
      delta: hero.lastElementChild.lastChild.textContent,
      gradient: svg?.querySelector("linearGradient")?.id,
      fill, line: svg?.querySelector('path[stroke]')?.getAttribute("d"),
    };
  }));
  const visible = charts.filter(({ delta }) => delta !== "—" && delta !== "NEW");
  const secondaryTrends = await page.$$eval(rows, (items) => items.flatMap((row) =>
    [4, 5].flatMap((index) => [...row.children[index].querySelectorAll("path[stroke]")]
      .map((line) => line.getAttribute("d")))));
  assert.ok(secondaryTrends.length > 0 && secondaryTrends.every((line) => line.includes(" C")));
  assert.ok(visible.length > 0);
  assert.equal(new Set(visible.map(({ gradient }) => gradient)).size, visible.length);
  for (const chart of charts) {
    if (chart.delta === "—" || chart.delta === "NEW") {
      assert.equal(chart.line, undefined);
      assert.equal(chart.fill, undefined);
      continue;
    }
    assert.match(chart.delta, /^[+-]?\d+\.\d{2}%$/);
    assert.equal(chart.fill, "url(#" + chart.gradient + ")");
    assert.match(chart.line, /^M[\d.]+,[\d.]+( C[\d., ]+)+$/);
    // Both derivatives must agree where consecutive cubic segments meet.
    const points = chart.line.slice(1).split(/ C| /).map((pair) => pair.split(",").map(Number));
    for (let i = 3; i < points.length - 1; i += 3) {
      for (const axis of [0, 1]) {
        const [a, b, c, d, e] = points.slice(i - 2, i + 3).map((point) => point[axis]);
        assert.ok(Math.abs((c - b) - (d - c)) < 1e-6, "Broken tangent");
        assert.ok(Math.abs((a - 2 * b + c) - (c - 2 * d + e)) < 1e-6, "Abrupt curvature change");
      }
    }
  }

  const stamp = "main details";
  const news = 'aside[aria-label="Новости от Люкс"]';
  const opener = 'button ::-p-text(Новости Люкс)';
  assert.equal(await page.$(news), null, "News must not cover the table on arrival");
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.click(opener);
  await page.waitForSelector(news);
  await page.click(news + ' button[aria-label="Свернуть виртуального помощника"]');
  await page.waitForSelector(news, { hidden: true });
  assert.equal(await page.evaluate(() => document.activeElement.innerText.includes("Новости Люкс")), true);
  await page.keyboard.press("Enter");
  await page.waitForSelector(news);
  await page.click(news + ' button[aria-label="Свернуть виртуального помощника"]');
  await page.waitForSelector(news, { hidden: true });
  await page.click(stamp + " summary");
  assert.ok(await page.$eval(stamp, (el) => el.open && el.innerText.includes("МСК")));
  await page.click(stamp + " summary");
  assert.ok(await page.$eval(stamp, (el) => !el.open));

  const active = () => page.$$eval(sorters, (buttons) => buttons
    .filter((button) => button.ariaPressed === "true")
    .map((button) => [button.ariaLabel, document.getElementById(button.getAttribute("aria-describedby"))?.textContent,
      getComputedStyle(button, "::after").content !== "none"]));
  assert.deepEqual(await active(), [["Сортировать по винрейту", "По убыванию", true]]);
  for (const metric of ["пикрейту", "банрейту", "тиру", "винрейту"]) {
    const label = "Сортировать по " + metric;
    for (const direction of ["По убыванию", "По возрастанию", null]) {
      await page.click(`main button[aria-label="${label}"]`);
      assert.deepEqual(await active(), direction ? [[label, direction, true]] : []);
    }
  }

  const footerLinks = await page.$$eval("footer a", (links) => links.map((link) => link.getAttribute("href")));
  assert.deepEqual(footerLinks, [
    "/", "https://lolm.qq.com", "https://wildrift.leagueoflegends.com",
    "https://boosty.to/lifeonfire/donate", "https://boosty.to/lifeonfire/donate",
  ]);
  assert.deepEqual(await page.$$eval("footer h2", (titles) => titles.map((title) => title.textContent)),
    ["Источники данных"]);
  await page.$eval("footer", (footer) => footer.scrollIntoView());
  await page.$$eval("footer img", (images) => Promise.all(images.map((image) => image.decode())));
  for (const width of [320, 390, 600, 601, 960, 961, 1440]) {
    await page.setViewport({ width, height: 850 });
    const fits = await page.$eval("footer", (footer) => {
      const links = Array.from(footer.querySelectorAll("a"), (a) => a.getBoundingClientRect());
      const qr = footer.querySelector('img[alt^="QR"]').getBoundingClientRect();
      const brand = footer.querySelector('a[href="/"]');
      const gap = brand.parentElement.getBoundingClientRect().bottom - brand.getBoundingClientRect().bottom;
      return footer.scrollWidth <= footer.clientWidth && qr.width === 116 && qr.height === 116 &&
        gap >= (innerWidth <= 600 ? 128 : 72) &&
        brand.textContent === document.querySelector("header a").textContent &&
        getComputedStyle(brand).fontFamily === getComputedStyle(document.querySelector("header")).fontFamily &&
        links.every((rect, i) => rect.left >= 0 && rect.right <= innerWidth && rect.height >= 32 &&
          links.slice(i + 1).every((other) => rect.right <= other.left || other.right <= rect.left ||
            rect.bottom <= other.top || other.bottom <= rect.top));
    });
    assert.ok(fits, "Footer links overlap or images are clipped at " + width);
  }
} finally {
  await browser.close();
}
