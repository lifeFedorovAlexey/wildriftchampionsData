// Positions are in viewport pixels and velocities in pixels per second.
type Surface = {
  left: number;
  top: number;
  width: number;
  curve: number;
  capacity: number[];
  depth: number[];
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  life: number;
};

const random = (low: number, high: number) => low + (high - low) * Math.random();

function measure(element: HTMLElement, previous?: Surface): Surface {
  const rect = element.getBoundingClientRect();
  const medal = element.dataset.snow === "medal";
  const edge = element.dataset.snow === "edge";
  const width = medal ? 27 : Math.max(1, rect.width - (edge ? 16 : rect.height * .62));
  const curve = medal ? 5 : edge ? 0 : 1.8;
  const limit = medal ? 4 : edge ? 16 : 7;
  const count = Math.max(5, Math.ceil(width / 5));
  const left = rect.left + (rect.width - width) / 2;
  const top = rect.top + (medal ? (rect.height - 44) / 2 + 3 : .6);
  if (previous?.depth.length === count + 1) return { ...previous, left, top, width };

  // The wind leaves thinner, exposed patches even when the bank is full.
  const phase = random(0, Math.PI * 2);
  const capacity = Array.from({ length: count + 1 }, (_, i) => {
    if (!i || i === count) return 0;
    const x = width * i / count;
    const wave = Math.cos(x / 11 + phase) * .19 + Math.sin(x / 4 + phase) * .14;
    const cover = edge ? .65 + .28 * Math.sin(x / 39 + phase) + .17 * Math.cos(x / 23) : .81;
    return limit * Math.max(0, Math.min(1, cover + wave));
  });
  // Start with a light dusting and preserve cleared patches across layout changes.
  const depth = capacity.map((max, i) => previous
    ? Math.min(max, previous.depth[Math.round(i / count * (previous.depth.length - 1))])
    : max * (edge ? .84 + .12 * Math.cos(phase + i * .7) : .68 + .19 * Math.cos(phase + i * .7)));
  return { left, top, width, curve, capacity, depth };
}

function base(s: Surface, t: number) {
  return s.top + s.curve * (2 * t - 1) ** 2;
}

function drawBank(ctx: CanvasRenderingContext2D, s: Surface) {
  const last = s.depth.length - 1;
  const fill = ctx.createLinearGradient(0, s.top - 3, 0, s.top + s.curve + 2);
  fill.addColorStop(0, "#ffffff");
  fill.addColorStop(.5, "#e0f4ff");
  fill.addColorStop(1, "#76a5cf");
  ctx.fillStyle = fill;
  ctx.beginPath();
  // Smooth the sampled snow surface and give the lower lip a slight overhang.
  ctx.moveTo(s.left, base(s, 0) - s.depth[1] * .2);
  for (const step of [1, -1]) {
    const scale = step === 1 ? -1 : .31;
    for (let j = 0; j <= last; j++) {
      const i = step === 1 ? j : last - j;
      const t = i / last;
      const x = s.left + s.width * t;
      const depth = i === 0 ? s.depth[1] * .6 : i === last ? s.depth[last - 1] * .6 : s.depth[i];
      const y = base(s, t) + scale * depth;
      if (j === last) {
        ctx.quadraticCurveTo(x, y, x, base(s, t) - depth / 3);
        continue;
      }
      const next = (i + step) / last;
      const nextY = base(s, next) + scale * s.depth[i + step];
      ctx.quadraticCurveTo(x, y, (x + s.left + s.width * next) / 2, (y + nextY) / 2);
    }
  }
  ctx.fill();
}

function flake(width: number, height: number): Particle {
  const size = .75 + Math.random() ** 2 * 2.1;
  return {
    x: random(0, width), y: random(-8, height), vx: random(-9, 9),
    vy: random(20, 38) + size * 15, size, phase: random(0, 6.28), life: Infinity,
  };
}

export function startSnowfall(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const crystal = new Path2D();
  for (let i = 0; i < 6; i++) {
    const x = Math.cos(i * Math.PI / 3), y = Math.sin(i * Math.PI / 3);
    crystal.moveTo(0, 0);
    crystal.lineTo(5 * x, 5 * y);
    crystal.moveTo(4 * x - 1.3 * y, 4 * y + 1.3 * x);
    crystal.lineTo(2.5 * x, 2.5 * y);
    crystal.lineTo(4 * x + 1.3 * y, 4 * y - 1.3 * x);
  }
  let width = 0, height = 0;
  let flakes: Particle[] = [];
  const crumbs: Particle[] = [];
  const banks = new WeakMap<HTMLElement, Surface>();
  let visible: Surface[] = [];
  let dirty = true;

  function invalidate() { dirty = true; }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio, 2);
    const pixels = Math.round(w * scale);
    if (w === width && h === height && canvas.width === pixels) return;
    width = w;
    height = h;
    canvas.width = pixels;
    canvas.height = Math.round(h * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(200, Math.ceil(width * height / 9000));
    flakes = flakes.filter(p => p.x < width && p.y < height).slice(0, count);
    while (flakes.length < count) flakes.push(flake(width, height));
    invalidate();
  }

  function layout() {
    dirty = false;
    visible = [];
    for (const element of document.querySelectorAll<HTMLElement>("[data-snow]")) {
      const surface = measure(element, banks.get(element));
      if (!element.offsetWidth || surface.top < 0 || surface.top > height + 8) continue;
      banks.set(element, surface);
      visible.push(surface);
    }
  }

  function shake(event: MouseEvent) {
    if (!(event.target instanceof Element)) return;
    const element = event.target.closest<HTMLElement>("[data-snow]");
    if (!element || element.matches(":disabled")) return;
    const s = banks.get(element);
    if (!s) return;
    const hit = event.target.closest("button")?.getBoundingClientRect();
    const center = event.detail ? event.clientX : hit ? hit.left + hit.width / 2 : s.left + s.width / 2;
    const radius = s.width > 160 ? Math.max(55, (hit?.width ?? 0) * .58) : Infinity;
    s.depth.forEach((depth, i) => {
      const t = i / (s.depth.length - 1);
      const x = s.left + t * s.width;
      if (Math.abs(x - center) > radius) return;
      s.depth[i] = 0;
      if (depth < .4) return;
      for (let j = 0; j < Math.ceil(depth / 2); j++) {
        crumbs.push({
          x: x + random(-2, 2), y: base(s, t) - random(0, depth),
          vx: (x - center) * 1.4 + random(-48, 48), vy: random(-92, 15),
          size: random(.8, Math.min(3.3, depth + .7)), phase: random(0, 6.28),
          life: random(.52, .95),
        });
      }
    });
    if (crumbs.length > 160) crumbs.splice(0, crumbs.length - 160);
  }

  function settle(p: Particle, oldY: number) {
    for (const s of visible) {
      if (p.x < s.left || p.x > s.left + s.width || oldY > s.top + s.curve ||
          p.y < s.top - 7) continue;
      const t = (p.x - s.left) / s.width;
      const i = Math.round(t * (s.depth.length - 1));
      const y = base(s, t) - s.depth[i];
      if (oldY > y || p.y < y || s.depth[i] >= s.capacity[i]) continue;
      // Only part of the snowfall is in the plane of the controls.
      if (Math.random() > (p.life === Infinity ? .68 : .28)) continue;
      for (let j = Math.max(0, i - 2); j <= Math.min(i + 2, s.depth.length - 1); j++) {
        s.depth[j] = Math.min(s.capacity[j], s.depth[j] + p.size * (1 - Math.abs(j - i) * .38));
      }
      return true;
    }
    return false;
  }

  let frame = 0, last = 0, time = 0;
  function animate(now: number) {
    frame = requestAnimationFrame(animate);
    if (now - last < 1000 / 60 - 1) return;
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    time += dt;
    if (dirty) layout();
    ctx.clearRect(0, 0, width, height);
    for (const s of visible) drawBank(ctx, s);
    ctx.fillStyle = ctx.strokeStyle = "#edf8ff";
    const wind = 10 * Math.sin(time * .57) + 4;
    for (let i = 0; i < flakes.length; i++) {
      const p = flakes[i];
      const oldY = p.y;
      p.y += p.vy * dt;
      p.x += (p.vx + wind + 13 * Math.sin(time * 1.6 + p.phase)) * dt;
      if (p.x < -4) p.x += width + 8;
      if (p.x > width + 4) p.x -= width + 8;
      if (p.y > height + 4 || settle(p, oldY)) {
        flakes[i] = flake(width, -4);
        continue;
      }
      ctx.globalAlpha = .19 + p.size * .25;
      if (p.size > 2.26) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.phase + time * .55);
        ctx.stroke(crystal);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (let i = crumbs.length - 1; i >= 0; i--) {
      const p = crumbs[i];
      const oldY = p.y;
      p.life -= dt;
      p.vy += 780 * dt;
      p.vx *= Math.exp(-1.25 * dt);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0 || p.y > height || (p.vy > 145 && settle(p, oldY))) {
        crumbs.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.min(1, p.life * 3);
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.size * 1.3, p.size * .8, p.phase + time * 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function visibility() {
    cancelAnimationFrame(frame);
    if (!document.hidden) frame = requestAnimationFrame(animate);
  }

  const changes = new MutationObserver(invalidate);
  changes.observe(document.body, { childList: true, subtree: true });
  const sizes = new ResizeObserver(invalidate);
  sizes.observe(document.body);
  window.addEventListener("resize", resize);
  document.addEventListener("scroll", invalidate, true);
  document.addEventListener("visibilitychange", visibility);
  document.addEventListener("click", shake, true);
  resize();
  visibility();
  return () => {
    cancelAnimationFrame(frame);
    changes.disconnect();
    sizes.disconnect();
    window.removeEventListener("resize", resize);
    document.removeEventListener("scroll", invalidate, true);
    document.removeEventListener("visibilitychange", visibility);
    document.removeEventListener("click", shake, true);
    canvas.width = 0;
  };
}
