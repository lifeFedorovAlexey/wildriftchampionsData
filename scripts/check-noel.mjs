// Run against the local UI with populated stats: node scripts/check-noel.mjs 3017
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import puppeteer from "puppeteer";

// Compare local bone and prop transforms, including tracks constant in only one clip.
const glb = readFileSync(new URL("../ui/public/virtual-assistant/noel.glb", import.meta.url));
const length = glb.readUInt32LE(12);
const model = JSON.parse(glb.subarray(20, 20 + length));
const defaults = { translation: [0, 0, 0], scale: [1, 1, 1], rotation: [0, 0, 0, 1] };
function sample(clip, frame) {
  const pose = model.nodes.map(node => ({ ...defaults, ...node }));
  for (const { target, sampler } of clip.channels) {
    const track = model.accessors[clip.samplers[sampler].output];
    const view = model.bufferViews[track.bufferView];
    assert.equal(track.componentType, 5126);
    const size = defaults[target.path].length;
    const offset = length + 28 + (view.byteOffset ?? 0) + (track.byteOffset ?? 0)
      + Math.min(frame, track.count - 1) * (view.byteStride ?? size * 4);
    pose[target.node][target.path] = Array.from({ length: size }, (_, i) => glb.readFloatLE(offset + i * 4));
  }
  return pose;
}
assert.equal(model.animations.length, 5);
for (const [i, clip] of model.animations.entries()) {
  const next = model.animations[(i + 1) % model.animations.length];
  const start = sample(next, 0);
  for (const [n, node] of sample(clip, Infinity).entries()) {
    for (const key of Object.keys(defaults)) {
      const same = sign => node[key].every((x, j) => Math.abs(x - sign * start[n][key][j]) < .0002);
      assert.ok(same(1) || (key === "rotation" && same(-1)),
        `${clip.name} → ${next.name}: ${node.name} ${key} jumps`);
    }
  }
}

const atFrame = (scene, frame, name) => sample(model.animations[scene - 1], frame)
  .find(node => node.name === name).translation;
const boxX = atFrame(3, 0, "Noel • Gift")[0];
assert.ok(boxX - .43 > -.6, "The gift needs clearance from the speaker at the left edge");
const starAt = frame => atFrame(5, frame, "Noel • Star");
const landed = atFrame(2, 137, "Noel • Star");
assert.ok(landed[2] < atFrame(2, 137, "Noel • Fir")[2], "Star must fall behind the fir");
assert.ok(landed.every((x, i) => Math.abs(x - starAt(0)[i]) < .005), "Pickup starts at the landing spot");
assert.ok(starAt(0)[1] < .25 && starAt(48)[1] < .25, "The star stays on the ground until pickup");
assert.ok(atFrame(5, 27, "mixamorig:Hips")[1] - atFrame(5, 48, "mixamorig:Hips")[1] > .15);
assert.ok(starAt(78)[1] > .8 && starAt(78)[1] < 1.4);
assert.ok(Math.abs(starAt(124)[1] - 1.606) < .002);
const mounted = starAt(124);
for (let frame = 125; frame <= 225; frame++) {
  assert.ok(starAt(frame).every((value, axis) => Math.abs(value - mounted[axis]) < .0002),
    "The star stays on the tree after release");
}

const origin = "http://127.0.0.1:" + Number(process.argv[2] ?? 3017);
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  let modelRequests = 0;
  let songRequests = 0;
  let speakers = 0;
  await page.evaluateOnNewDocument(() => {
    window.players = [];
    const fetch = window.fetch.bind(window);
    window.loads = [];
    window.fetch = (url, options) => {
      if (String(url).startsWith("/virtual-assistant/")) {
        window.loads.push([document.readyState, options?.priority]);
      }
      return fetch(url, options);
    };
    const source = AudioContext.prototype.createMediaElementSource;
    AudioContext.prototype.createMediaElementSource = function (media) {
      window.players.push(media);
      return source.call(this, media);
    };
    const createGain = AudioContext.prototype.createGain;
    AudioContext.prototype.createGain = function () {
      const gain = createGain.call(this);
      window.gain = gain.gain;
      return gain;
    };
    const gl = WebGL2RenderingContext.prototype;
    const draw = gl.drawElements;
    gl.drawElements = function (...args) {
      if (window.measureShot && this.canvas.closest("[data-noel]")) {
        const program = this.getParameter(this.CURRENT_PROGRAM);
        const projection = this.getUniformLocation(program, "projectionMatrix");
        if (projection) {
          const m = this.getUniform(program, projection);
          window.measureShot([m[0], m[5]].join(","));
          window.measureShot = null;
        }
      }
      return draw.apply(this, args);
    };
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" || msg.text().includes("Couldn't load texture")) errors.push(msg.text());
  });
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname.includes("faerie-lux")) errors.push("Old fairy asset requested");
    if (url.pathname.endsWith("noel.glb")) modelRequests++;
    if (url.pathname.endsWith("noel-speaker.glb")) speakers++;
    if (url.pathname.endsWith("firestarter.m4a")) songRequests++;
    if (url.origin === origin || url.protocol === "data:" || url.protocol === "blob:") request.continue();
    else request.abort();
  });
  const scene = (n) => '[data-noel="' + n + '"]';
  const motion = (value) => page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value }]);
  await motion("no-preference");
  for (const suffix of ["/", "/?noel=6"]) {
    await page.goto(origin + suffix, { waitUntil: "networkidle2" });
    assert.equal(await page.$("[data-noel]"), null);
    await page.waitForFunction(() => window.loads.length >= 3);
    assert.deepEqual(await page.evaluate(() => window.loads), Array(3).fill(["complete", "low"]));
    assert.equal(await page.evaluate(() => window.players.length), 0);
  }
  assert.equal(modelRequests, 2);
  assert.equal(speakers, 2);
  assert.equal(songRequests, 2);
  const news = 'aside[aria-label="Новости от Люкс"]';
  const opener = 'button ::-p-text(Новости Люкс)';
  const close = news + ' button[aria-label="Свернуть виртуального помощника"]';
  const warmed = [modelRequests, speakers, songRequests];
  const tableTop = () => page.$eval('main button[aria-label="Сортировать по винрейту"]', (element) =>
    element.getBoundingClientRect().top);
  const top = await tableTop();
  await page.click(opener);
  await page.waitForSelector(news);
  await page.waitForSelector(news + " [data-noel]", { timeout: 5000 });
  assert.equal(await page.$$eval(news + " [data-noel]", (items) => items.length), 1,
    "The winter model must replace the news assistant");
  await page.waitForSelector(scene(1));
  assert.deepEqual([modelRequests, speakers, songRequests], warmed, "Opening must reuse background fetches");
  await page.click(close);
  await page.waitForSelector(news, { hidden: true });
  const normalRequests = modelRequests;
  assert.ok(normalRequests > 0);
  await motion("reduce");
  await page.goto(origin + "/?noel=2", { waitUntil: "networkidle2" });
  await page.waitForSelector(scene(0) + " img");
  const speaker = 'button[aria-label="Музыка танца Люкс"]';
  assert.equal(await page.$(speaker), null);
  assert.equal(modelRequests, normalRequests);
  assert.equal(await tableTop(), top, "Direct links must not move the filters or table");
  await motion("no-preference");
  await page.waitForSelector(scene(2));
  await page.waitForSelector(scene(3), { timeout: 18000 });
  const requests = modelRequests;
  for (const [i, [width, height, minimum]] of [
    [320, 568, 130], [390, 844, 400], [800, 600, 160], [1280, 720, 280], [1440, 850, 410],
  ].entries()) {
    await page.setViewport({ width, height });
    const fits = await page.$eval(news, (panel, minimum) => {
      const avatars = document.querySelectorAll("[data-noel]");
      const avatar = panel.querySelector("[data-noel]").getBoundingClientRect();
      const bubble = panel.querySelector("section").getBoundingClientRect();
      const list = panel.querySelector("ul").getBoundingClientRect();
      if (bubble.bottom - list.bottom < 13) return false;
      if (innerWidth <= 640 && panel.querySelector("ul a").getBoundingClientRect().bottom > list.bottom) return false;
      return avatars.length === 1 && avatar.top >= bubble.bottom && avatar.top - bubble.bottom <= 12
        && Math.abs(avatar.left + avatar.width / 2 - bubble.left - bubble.width / 2) <= 1
        && avatar.height <= 500 && innerWidth - bubble.right <= 75
        && avatar.height >= minimum && avatar.top >= 0 && avatar.left >= 0
        && avatar.right <= innerWidth && avatar.bottom <= innerHeight;
    }, minimum);
    assert.ok(fits, "News should sit directly above the character on the right at " + width);
    await page.click("[data-noel]");
    await page.waitForSelector(scene((i + 3) % 5 + 1), { timeout: 2000 });
  }
  assert.equal(modelRequests, requests, "Switching scenes downloaded the GLB again");
  const shots = new Set();
  for (const id of [4, 5, 1, 2, 3]) {
    await page.click("[data-noel]");
    await page.waitForSelector(scene(id));
    shots.add(await page.evaluate(() => new Promise(resolve => { window.measureShot = resolve; })));
  }
  assert.equal(shots.size, 1, "Camera zoom must stay fixed for the full loop");
  assert.equal(await page.evaluate(() => window.players.length), 0);
  assert.equal(speakers, requests);
  assert.ok(await page.$eval(speaker, el => {
    const r = el.getBoundingClientRect();
    const canvas = document.querySelector("[data-noel] canvas").getBoundingClientRect();
    return !el.querySelector("svg") && r.width >= 44 && r.left >= canvas.left && r.bottom <= canvas.bottom
      && r.right < canvas.left + canvas.width * .26 && el === document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 4);
  }), "The power control must be on the 3D speaker");
  assert.equal(await page.$eval(speaker, el => el.ariaPressed), "false");
  await page.click(speaker);
  await page.waitForSelector(speaker + '[aria-pressed="true"]');
  await page.waitForFunction(() => window.players[0]?.currentTime > .1);
  assert.ok(await page.evaluate(() => window.gain.value > 0 && window.gain.value < .05));
  await page.waitForFunction(() => window.players[0].currentTime > 1.6);
  assert.ok(await page.evaluate(() => window.players[0].duration > 170 && window.players[0].loop
    && window.gain.value > .05 && window.gain.value < .12));
  const steady = await page.evaluate(() => window.gain.value);
  await page.click(scene(3));
  await page.waitForSelector(scene(4));
  await page.waitForFunction(() => window.players[0].currentTime > 10);
  assert.equal(await page.evaluate(() => window.gain.value), steady, "No volume boost during the dance");
  await page.click(scene(4));
  await page.waitForSelector(scene(5));
  assert.equal(await page.evaluate(() => window.gain.value), steady);
  assert.ok(await page.evaluate(() => !window.players[0].paused));
  await page.click(speaker);
  const paused = await page.evaluate(() => window.players[0].currentTime);
  assert.ok(await page.evaluate(() => window.players[0].paused));
  await page.click(speaker);
  await page.waitForFunction(time => window.players[0].currentTime > time, {}, paused);
  assert.equal(await page.evaluate(() => window.players.length), 1);
  await page.evaluate(() => { const song = window.players[0]; song.currentTime = song.duration - 2; });
  await page.waitForFunction(() => window.players[0].currentTime > 170 && window.gain.value < .035);
  await page.waitForFunction(() => window.players[0].currentTime < 1 && !window.players[0].paused);
  await page.waitForFunction(() => window.gain.value > .085);
  assert.equal(songRequests, requests, "Enabling music must reuse the M4A");
  await page.click(close);
  await page.waitForSelector("[data-noel]", { hidden: true });
  assert.ok(await page.evaluate(() => window.players[0].paused));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
