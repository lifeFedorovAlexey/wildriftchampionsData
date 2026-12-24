// Run against the local frontend: node scripts/check-role-icons.mjs [port]
import assert from "node:assert/strict";
import puppeteer from "puppeteer";
import { LANE_OPTIONS, RANK_OPTIONS } from "../ui/lib/workflow-options.js";

const origin = "http://127.0.0.1:" + Number(process.argv[2] ?? 3300);
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname.endsWith("/api/latest-stats-snapshot")) {
      return request.respond({ contentType: "application/json", body: JSON.stringify({
        items: [{ slug: "ahri", rank: "diamondPlus", lane: "mid", pickRate: 12, banRate: 4 }],
      }) });
    }
    if (url.pathname.endsWith("/api/champions")) {
      return request.respond({ contentType: "application/json", body: '[{"slug":"ahri","name":"Ahri"}]' });
    }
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
  const group = await icons[0].evaluateHandle((icon) => icon.parentElement.parentElement);
  const selectedCount = () => group.evaluate((row) => row.querySelectorAll('[aria-pressed="true"]').length);
  assert.equal(await group.evaluate((row) => row.querySelectorAll("button").length), LANE_OPTIONS.length);
  assert.equal(await selectedCount(), 0);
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
  assert.equal(await selectedCount(), 0);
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
  assert.equal(await selectedCount(), 1);
  await select(3);
  await page.waitForFunction((row) => !row.querySelector('[aria-pressed="true"]'), { timeout: 2500 }, group);

  await page.goto(origin + "/picks-bans", { waitUntil: "networkidle2" });
  const mid = await page.waitForSelector('button[aria-label="Мид"]');
  assert.equal(await mid.evaluate((button) => button.parentElement.children.length), LANE_OPTIONS.length);
  const allLanes = () => page.evaluate(() => document.body.innerText.includes("Все линии"));
  assert.ok(await allLanes());
  await mid.click();
  assert.equal(await allLanes(), false);
  await mid.click();
  assert.ok(await allLanes());

  const rankGroup = '[role="group"][aria-label="Ранг"]';
  async function checkControls(name, labels) {
    const group = `[role="group"][aria-label="${name}"]`;
    const currentRank = () => page.$eval(`${rankGroup} [aria-pressed=true]`, (rank) => rank.textContent);
    const initialRank = await currentRank();
    assert.deepEqual(await page.$$eval(`${group} button`, (buttons) =>
      buttons.map((button) => button.textContent)), labels);
    for (const label of labels) {
      await page.click(`${group} button[title="${label}"]`);
      const active = await page.$$eval(`${group} button[aria-pressed=true]`, (buttons) =>
        buttons.map((button) => ({
          label: button.textContent,
          marked: getComputedStyle(button, "::after").content !== "none",
          height: button.offsetHeight,
        })));
      assert.deepEqual(active, [{ label, marked: true, height: 30 }]);
      assert.equal(await currentRank(), initialRank);
    }
  }
  await checkControls("Объём выдачи", ["Топ 5", "Топ 10", "Топ 20", "Все"]);
  assert.ok(await page.evaluate(() => document.body.innerText.includes("Все чемпионы")));
  await page.goto(origin + "/trends", { waitUntil: "networkidle2" });
  await page.waitForSelector('button[title="Алмаз"]');
  await checkControls("Период", ["Неделя", "Месяц", "Всё"]);

  await page.setViewport({ width: 1440, height: 850 });
  const desktopNav = "header > div > nav";
  const selectedSections = () => page.$$eval(desktopNav + ' [data-active="true"]', (items) =>
    items.map((item) => item.getAttribute("aria-controls")));
  assert.deepEqual(await selectedSections(), ["nav-picks-bans"]);
  await page.click(desktopNav + ' [aria-controls="nav-tier-inq"]');
  assert.deepEqual(await selectedSections(), ["nav-picks-bans"], "Opening a menu changed the current section");
  await page.keyboard.press("Escape");
  await page.click(desktopNav + ' [aria-controls="nav-picks-bans"]');
  await page.waitForSelector('#nav-picks-bans a[aria-current="page"]', { visible: true, timeout: 3000 });
  const markedItems = (nav) => [...nav.querySelectorAll("a,button,summary,span")]
    .filter((el) => el.offsetWidth && getComputedStyle(el, "::after").content !== "none")
    .map((el) => el.textContent.trim());
  assert.deepEqual(await page.$eval(desktopNav, markedItems), ["Графики"]);
  await page.setViewport({ width: 390, height: 850 });
  await page.click('header button[aria-label="Открыть меню"]');
  assert.deepEqual(await page.$eval("header dialog[open] nav", markedItems), ["Графики"]);
  await page.click('header button[aria-label="Закрыть меню"]');

  await page.goto(origin + "/", { waitUntil: "load" });
  const selectionStyle = (element) => {
    const line = getComputedStyle(element, "::after");
    return [getComputedStyle(element).color, line.backgroundImage, line.height];
  };
  const winRateStyle = await page.$eval('main button[aria-label="Сортировать по винрейту"]', selectionStyle);
  assert.ok(winRateStyle[1].includes("linear-gradient"));
  const art = await page.$eval('main img[alt=""]', (img) =>
    img.complete && img.naturalWidth > 0 && decodeURIComponent(img.currentSrc));
  assert.ok(art && art.includes("demacia-plaza"), "Missing Demacia plaza");
  for (const width of [390, 360, 320, 839, 840, 1100, 1440]) {
    await page.setViewport({ width, height: 850 });
    const archOffset = await page.$eval('main img[alt=""]', (image) =>
      parseFloat(getComputedStyle(image).objectPosition.split(" ")[1]) / image.clientHeight);
    assert.ok(archOffset < -0.1 && archOffset > -0.17, "Plaza crop outside the arch at " + width);
    const headerFits = await page.$eval("header", (header) => {
      const links = [...header.querySelectorAll("a,button")].filter((el) => el.offsetWidth);
      const current = links.find((el) => el.dataset.active === "true");
      const accent = links[0].querySelector("span > span");
      const active = current && getComputedStyle(current);
      return header.scrollWidth <= header.clientWidth &&
        getComputedStyle(accent).fontFamily === getComputedStyle(header).fontFamily &&
        parseFloat(getComputedStyle(accent).fontSize) > parseFloat(getComputedStyle(accent.parentElement).fontSize) &&
        links[0].getBoundingClientRect().right <= links[1].getBoundingClientRect().left &&
        (innerWidth < 1100 || (active &&
          active.textShadow === "none" && active.boxShadow === "none" && active.borderWidth === "0px" &&
          active.webkitTextStrokeWidth === "0px" &&
          active.color !== getComputedStyle(header).color));
    });
    assert.ok(headerFits, "Navigation overlap or missing active link at " + width);
    if (width >= 1100) {
      assert.deepEqual(await page.$eval(desktopNav + ' [aria-current="page"]', selectionStyle), winRateStyle);
    }
    const heading = await page.$eval("h1", (title) => ({
      text: title.textContent,
      height: title.getBoundingClientRect().height,
    }));
    assert.equal(heading.text, "Статистика чемпионов");
    assert.ok(heading.height <= 1, "Duplicate visible homepage title at " + width);
    const gap = await page.$eval('button[title="Алмаз"]', (rank) =>
      rank.getBoundingClientRect().top - document.querySelector("header").getBoundingClientRect().bottom);
    assert.ok(gap >= 0 && gap <= 24, "Unexpected gap above rank filters: " + gap);
    const ranks = await page.$eval('button[title="Алмаз"]', (button) =>
      Array.from(button.parentElement.children, (rank) => ({
        label: rank.textContent,
        height: rank.getBoundingClientRect().height,
        top: rank.getBoundingClientRect().top,
        right: rank.getBoundingClientRect().right,
        left: rank.getBoundingClientRect().left,
        fits: rank.scrollWidth <= rank.clientWidth,
      })));
    assert.deepEqual(ranks.map((rank) => rank.label), RANK_OPTIONS.map((rank) => rank.label));
    const [diamond, master, gm, challenger, all] = ranks.map((rank) => rank.right - rank.left);
    assert.ok(Math.max(gm, all) < diamond && diamond < master && master < challenger,
      "Rank buttons must keep their label-specific widths at " + width);
    assert.ok(ranks.every((rank) => rank.height <= (width < 480 ? 30 : 32)), "Oversized ranks at " + width);
    assert.ok(ranks.every((rank) => rank.top === ranks[0].top && rank.fits &&
      rank.left >= 0 && rank.right <= width), "Rank filters do not fit at " + width);
    const lanes = await page.$$eval(selector, (icons) => icons.map((icon) => {
      const rect = icon.getBoundingClientRect();
      return { center: rect.left + rect.width / 2, top: rect.top, bottom: rect.bottom };
    }));
    assert.equal(lanes.length, LANE_OPTIONS.length);
    assert.ok(lanes.every((lane) => Math.abs(lane.top - lanes[2].top) < 3), "Wrapped medallions");
    const center = (ranks[2].left + ranks[2].right) / 2;
    const rankBottom = ranks[0].top + ranks[0].height;
    assert.ok(lanes.every((lane) => lane.top > rankBottom), "Roles must sit below ranks at " + width);
    assert.ok(Math.abs(center - lanes[2].center) < 2, "Filter rows must share a centre at " + width);
    if (width >= 840) {
      const step = lanes[1].center - lanes[0].center;
      assert.ok(lanes.every((lane, i) => Math.abs(lane.center - lanes[0].center - i * step) < 1),
        "Role spacing must stay uniform at " + width);
      const tableTop = await page.$eval('main button[aria-label="Сортировать по винрейту"]',
        (button) => button.parentElement.getBoundingClientRect().top);
      assert.ok(Math.abs(tableTop - lanes[2].bottom - gap) <= 3, "Uneven vertical spacing at " + width);
      const reachable = await page.$$eval(selector, (icons) => icons.every((icon) => {
        const button = icon.closest("button");
        const rect = button.getBoundingClientRect();
        return button.contains(document.elementFromPoint(rect.left + rect.width / 2, rect.bottom - 3));
      }));
      assert.ok(reachable, "Date or news overlap roles at " + width);
    }
  }

  await page.setViewport({ width: 390, height: 850 });
  await page.click('header button[aria-label="Открыть меню"]');
  const mobileCurrent = 'header dialog[open] nav [aria-current="page"] span';
  assert.deepEqual(await page.$eval(mobileCurrent, selectionStyle), winRateStyle);
  await page.click('header button[aria-label="Закрыть меню"]');

  for (const label of ["Алмаз", "Мастер", "Все"]) {
    await page.click(`${rankGroup} button[title="${label}"]`);
    const selected = await page.$$eval(`${rankGroup} button`, (buttons) =>
      buttons.map((button) => ({
        label: button.textContent,
        pressed: button.ariaPressed === "true",
        marked: getComputedStyle(button, "::after").content !== "none",
      })));
    assert.deepEqual(selected.filter((rank) => rank.pressed || rank.marked),
      [{ label, pressed: true, marked: true }]);
  }

  const news = 'aside[aria-label="Новости от Люкс"]';
  if (!await page.$(news)) {
    const restore = await page.waitForSelector('button ::-p-text(Новости Люкс)');
    await restore.click();
  }
  await page.waitForSelector(news);
  for (const [width, height] of [[800, 600], [375, 568], [1280, 720]]) {
    await page.setViewport({ width, height });
    await page.hover(news + " button");
    const canDismiss = await page.$eval(news, (panel) => {
      const close = panel.querySelector("button");
      const list = panel.querySelector("ul");
      const bubble = panel.querySelector("section").getBoundingClientRect();
      list.scrollTop = list.scrollHeight;
      const rect = close.getBoundingClientRect();
      const style = getComputedStyle(close);
      return rect.right <= bubble.right && rect.bottom <= list.getBoundingClientRect().top &&
        style.backgroundColor === "rgba(0, 0, 0, 0)" && style.borderWidth === "0px" &&
        getComputedStyle(list).scrollbarWidth === "none" &&
        list.scrollHeight - list.clientHeight - list.scrollTop < 1 &&
        list.clientHeight > 0 && list.scrollWidth <= list.clientWidth &&
        close.contains(document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2));
    });
    assert.ok(canDismiss, "News close button must stay in the panel at " + width);
    const blocked = await page.$$eval(`${rankGroup} button, main button[aria-label][aria-pressed]`, (buttons) =>
      buttons.filter((button) => {
        const { left, top, width, height } = button.getBoundingClientRect();
        return !button.contains(document.elementFromPoint(left + width / 2, top + height / 2));
      }).map((button) => button.title || button.ariaLabel));
    assert.deepEqual(blocked, [], "News cover filters at " + width + ": " + blocked.join(", "));
  }
  await page.focus(news + " button");
  await page.keyboard.press("Enter");
  await page.waitForSelector(news, { hidden: true, timeout: 3000 });
} finally {
  await browser.close();
}
