// Career City: every job in content.js is a building. Its height is the time spent there,
// about one floor for every two months. A job that ends in "now" is still under construction.
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cv = $("city"), c = cv.getContext("2d"), TAU = Math.PI * 2, C = .866;
const colours = ["#ffb454", "#3fd8c0", "#a68bff", "#ff8f70", "#25c2ff", "#25c2ff", "#8be36a"];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const css = (k, a = 1) => `rgba(${k.map(Math.round)},${a})`;
const hash = (a, b = 0, d = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + d * 74.7) * 43758.5; return v - Math.floor(v); };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const month = s => { const d = /now|present/i.test(s) ? new Date() : new Date("1 " + s.trim()); return d.getFullYear() * 12 + d.getMonth(); };
const articles = [...$("jobs").children];
const town = SITE.experience.map((j, n) => {
  const [from, to] = j.dates.split("–");
  return { j, n, article: articles[n], floors: Math.max(2, Math.round((month(to) - month(from) + 1) / 2)), now: /now|present/i.test(to), iot: j.tech.includes("IoT"), lit: 0 };
}).reverse();
town.forEach((b, i) => {
  const before = town[i - 1];
  b.i = i; b.col = rgb(colours[i % colours.length]);
  b.twin = before && before.j.company === b.j.company;             // promoted: same company, joined by a bridge
  b.back = b.twin ? before.back : before ? !before.back : false;
  b.born = .15 + i * .28;
});
const order = [...town].sort((a, b) => b.back - a.back || a.i - b.i);

$("years").innerHTML = town.map(b => `<button style="--c:${colours[b.i % colours.length]}" aria-label="${esc(`${b.j.role}, ${b.j.company}, ${b.j.dates}`)}"><b>${esc(b.j.company)}</b><span>${esc(b.j.dates)}</span></button>`).join("");
const tabs = [...$("years").children];
$("experience").classList.add("has-city");

let W = 0, H = 0, gap, size, step, fh, base, on, over, cam = 0, time = 2, start = calm ? -99 : null, raf = 0, last = 0, visible = false;
const P = (x, y, z = 0) => [(x - y) * C - cam, (x + y) * .5 - z + base];
const poly = (pts, fill) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fillStyle = fill; c.fill(); };
const line = (pts, stroke, w = 1) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.strokeStyle = stroke; c.lineWidth = w; c.stroke(); };

const place = () => {
  gap = Math.max(W / town.length, 124); size = gap * .43; fh = gap * .082; step = gap / (2 * C); base = H - gap * .62;
  town.forEach(b => { const o = b.back ? -gap * .17 : gap * .17; b.x = (b.i + .5) * step + o; b.y = -(b.i + .5) * step + o; b.w = size * (b.floors < 4 && !b.now ? .82 : 1); });
};
const aim = b => { const all = gap * town.length; return all <= W + 1 ? (all - W) / 2 : clamp((b.i + .5) * gap - W / 2, 0, all - W); };

const slab = (b, w, z, h, k, glow, alpha) => {
  const { x, y } = b, r = w / 2, dark = [13, 24, 37], L = P(x - r, y + r, z), F = P(x + r, y + r, z), R = P(x + r, y - r, z), B = P(x - r, y - r, z), up = p => [p[0], p[1] - h];
  c.globalAlpha = alpha;
  poly([L, F, up(F), up(L)], css(mix(dark, b.col, .1 + glow * .16)));
  poly([F, R, up(R), up(F)], css(mix(dark, b.col, .04 + glow * .09)));
  poly([up(L), up(F), up(R), up(B)], css(mix([24, 42, 62], b.col, .16 + glow * .3)));
  for (let side = 0; side < 2; side++) for (let n = 0; n < 4; n++) {
    const id = side * 4 + n, awake = hash(b.i, k + Math.floor(time / 5 + hash(k, id) * 9) * .37, id) > .5 - b.lit * .42;
    const A = side ? F : L, Z = side ? R : F, at = t => [A[0] + (Z[0] - A[0]) * t, A[1] + (Z[1] - A[1]) * t], p = at(.1 + n * .215), q = at(.1 + n * .215 + .13);
    poly([[p[0], p[1] - h * .25], [q[0], q[1] - h * .25], [q[0], q[1] - h * .75], [p[0], p[1] - h * .75]], awake ? css(mix(b.col, [255, 244, 222], .3), (side ? .5 : .75) * (.55 + glow * .45)) : "rgba(5,10,16,.75)");
  }
  c.globalAlpha = 1;
};

const building = b => {
  const age = time - start - b.born, glow = Math.max(b.lit, over === b ? .5 : 0), roofs = Math.round(b.floors * .66), scan = (time * 9) % (b.floors + 10);
  const g = P(b.x, b.y);
  c.save(); c.translate(...g); c.scale(1, .577);                     // light on the ground
  const spread = b.w * 1.5, light = c.createRadialGradient(0, 0, 0, 0, 0, spread);
  light.addColorStop(0, css(b.col, .1 + glow * .32)); light.addColorStop(1, css(b.col, 0)); c.fillStyle = light; c.beginPath(); c.arc(0, 0, spread, 0, TAU); c.fill();
  if (b.lit > .05) for (let i = 0; i < 2; i++) { const t = (time * .45 + i / 2) % 1; c.beginPath(); c.arc(0, 0, b.w * (.9 + t * .7), 0, TAU); c.strokeStyle = css(b.col, (1 - t) * .6 * b.lit); c.lineWidth = 2; c.stroke(); }
  c.restore();
  let top = 0, w = b.w;
  for (let k = 0; k < b.floors; k++) {
    const t = clamp((age - k * .075) / .42); if (!t) break;
    const e = 1 - (1 - t) ** 3; w = b.floors > 9 && k >= roofs ? b.w * .74 : b.w; top = k + 1;
    slab(b, w, k * fh + (1 - e) * 130, fh * .92, k, clamp(glow + (Math.abs(scan - k) < 1.2 ? b.lit * .8 : 0), 0, 1.4), e);
  }
  b.top = top * fh; b.done = age > b.floors * .075 + .42;
  if (!b.done) return;
  const roof = b.top, r = w / 2;
  if (b.now) crane(b, roof);
  else if (b.iot) {                                                  // antenna sending data
    const a = P(b.x, b.y, roof), m = P(b.x, b.y, roof + gap * .24); line([a, m], css(b.col, .9), 2);
    for (let i = 0; i < 3; i++) { const t = (time * .5 + i / 3) % 1; for (const s of [0, Math.PI]) { c.beginPath(); c.arc(...m, 5 + t * gap * .19, s - .7, s + .7); c.strokeStyle = css(b.col, 1 - t); c.lineWidth = 2; c.stroke(); } }
    c.beginPath(); c.arc(...m, 3, 0, TAU); c.fillStyle = "#fff"; c.fill();
  } else {                                                           // roof edge and a slow warning light
    line([P(b.x - r, b.y + r, roof), P(b.x + r, b.y + r, roof), P(b.x + r, b.y - r, roof)], css(b.col, .35 + glow * .6), 1.5);
    const a = P(b.x - r * .4, b.y - r * .4, roof), blink = Math.max(0, Math.sin(time * 1.6 + b.i * 2)) ** 4; line([a, [a[0], a[1] - gap * .1]], "rgba(150,175,200,.6)", 1.5);
    c.beginPath(); c.arc(a[0], a[1] - gap * .1, 2 + blink * 2, 0, TAU); c.fillStyle = `rgba(255,110,110,${.35 + blink * .65})`; c.fill();
  }
  if (b.lit > .02) {                                                 // beam from the chosen building
    const p = P(b.x, b.y, roof), bw = w * .5, beam = c.createLinearGradient(0, p[1], 0, 0); beam.addColorStop(0, css(b.col, .3 * b.lit)); beam.addColorStop(1, css(b.col, 0));
    poly([[p[0] - bw * .5, p[1]], [p[0] + bw * .5, p[1]], [p[0] + bw, 0], [p[0] - bw, 0]], beam);
  }
};

const crane = (b, roof) => {
  const r = b.w / 2, col = css([255, 200, 90], .9), h = fh * 3;
  c.setLineDash([3, 4]);                                             // floors still to come
  for (const [x, y] of [[-r, r], [r, r], [r, -r]]) line([P(b.x + x, b.y + y, roof), P(b.x + x, b.y + y, roof + h)], css(b.col, .6), 1.2);
  for (let k = 1; k < 4; k++) line([P(b.x - r, b.y + r, roof + k * fh), P(b.x + r, b.y + r, roof + k * fh), P(b.x + r, b.y - r, roof + k * fh)], css(b.col, .6), 1.2);
  c.setLineDash([]);
  const foot = P(b.x - r * .6, b.y - r * .6, roof), t = [foot[0], foot[1] - gap * .74], swing = Math.sin(time * .45), arm = gap * .4 * swing, tip = [t[0] + arm, t[1] + gap * .05 * Math.cos(time * .45)];
  line([foot, t], col, 3); line([[t[0] - arm * .4, t[1] - gap * .02 * Math.cos(time * .45)], tip], col, 3); line([[t[0], t[1] - gap * .09], tip], col, 1); line([t, [t[0], t[1] - gap * .09]], col, 3);
  const drop = gap * (.2 + .1 * Math.sin(time * .9)), hook = [t[0] + arm * .85, tip[1] + drop]; line([[hook[0], tip[1]], hook], "rgba(220,230,240,.7)", 1);
  poly([[hook[0] - 9, hook[1]], [hook[0], hook[1] + 5], [hook[0] + 9, hook[1]], [hook[0], hook[1] - 5]], css(b.col, .95));
};

const label = b => {
  const p = P(b.x, b.y, b.top), y = Math.max(20, p[1] - gap * (b.now ? 1.1 : b.iot ? .46 : .3));
  c.font = "600 15px Inter, system-ui, sans-serif"; const w = c.measureText(b.j.company).width + 24, x = clamp(p[0], w / 2 + 4, W - w / 2 - 4);
  c.beginPath(); c.roundRect(x - w / 2, y - 15, w, 30, 15); c.fillStyle = "#080b11e6"; c.fill(); c.strokeStyle = css(b.col, .8); c.lineWidth = 1.5; c.stroke();
  c.fillStyle = "#eef4fb"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(b.j.company, x, y + 1);
};

const streets = () => {
  const reach = Math.ceil((W + H) / step) + 2, first = Math.floor(cam / (step * C * 2)) - 3, cell = step / 2;
  for (let i = -6; i < reach * 2; i++) {                              // ground grid
    const g = (first * 2 + i) * cell;
    line([P(g, -g - H, 0), P(g, -g + H, 0)], "rgba(60,120,160,.13)"); line([P(g - H, -g, 0), P(g + H, -g, 0)], "rgba(60,120,160,.13)");
  }
  const road = [], grown = clamp((time - start) / (town.length * .28 + .4)) * (town.length - 1);
  town.forEach((b, i) => { if (i) road.push([b.x, town[i - 1].y]); road.push([b.x, b.y]); });
  c.lineJoin = "round";
  const n = Math.max(2, Math.ceil(grown * 2) + 1), pts = road.slice(0, n).map(p => P(...p));
  line(pts, "rgba(20,36,54,.95)", gap * .13); c.setLineDash([gap * .05, gap * .07]); line(pts, "rgba(120,170,205,.45)", 1.2); c.setLineDash([]);
  if (grown < town.length - 1) return;
  for (let k = 0; k < 9; k++) {                                       // traffic, always moving forward in time
    for (let s = 0; s < 5; s++) {
      const u = ((time * .055 + k / 9) % 1) * (road.length - 1) - s * .035; if (u < 0) continue;
      const i = Math.min(Math.floor(u), road.length - 2), f = u - i, a = road[i], b = road[i + 1], p = P(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
      c.beginPath(); c.arc(p[0], p[1], 3 - s * .45, 0, TAU); c.fillStyle = `rgba(${k % 3 ? "120,225,255" : "255,205,130"},${1 - s * .2})`; c.fill();
    }
  }
};

const bridge = b => {
  const a = town[b.i - 1]; if (!a.done || !b.done) return;
  const t = clamp((time - start - b.born - b.floors * .075 - .42) / .5), z = Math.min(a.floors, b.floors) * .6 * fh, p = P(a.x + a.w / 2, a.y - a.w / 2, z), q = P(b.x - b.w / 2, b.y + b.w / 2, z), x = p[0] + (q[0] - p[0]) * t, h = fh * .8;
  poly([p, [x, q[1]], [x, q[1] - h], [p[0], p[1] - h]], css(mix([20, 40, 60], b.col, .45))); line([[p[0], p[1] - h], [x, q[1] - h]], css(b.col), 2);
  const m = (time * .6) % 1; if (t === 1) { c.beginPath(); c.arc(p[0] + (x - p[0]) * m, p[1] - h / 2, 2.4, 0, TAU); c.fillStyle = "#fff"; c.fill(); }
};

const draw = () => {
  c.clearRect(0, 0, W, H); streets(); order.forEach(building); town.forEach(b => b.twin && bridge(b));
  if (over && over !== on && over.done) label(over); if (on.done) label(on);
};
const loop = t => {
  const dt = Math.min((t - last) / 1000, .05); last = t; time += dt; const k = 1 - Math.exp(-dt * 6);
  town.forEach(b => b.lit += ((b === on) - b.lit) * k); cam += (aim(on) - cam) * k; draw();
  raf = visible ? requestAnimationFrame(loop) : 0;
};
const go = () => { if (visible && !raf && !calm) raf = requestAnimationFrame(t => { last = t; loop(t); }); };

const pick = (b, focus) => {
  on = b; tabs.forEach((t, i) => t.setAttribute("aria-pressed", i === b.i));
  town.forEach(o => o.article.hidden = o !== b);
  const t = tabs[b.i], strip = $("years"); strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2, behavior: calm || !W ? "auto" : "smooth" });
  if (focus) t.focus({ preventScroll: true });
  if (calm && W) { town.forEach(o => o.lit = +(o === b)); cam = aim(b); draw(); }
};
tabs.forEach((t, i) => t.onclick = () => pick(town[i]));
$("years").onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], b = d && town[on.i + d]; if (d) e.preventDefault(); if (b) pick(b, true); };

const under = e => {
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  return [...order].reverse().find(b => { const p = P(b.x, b.y); return Math.abs(x - p[0]) < b.w * C && y < p[1] + b.w / 2 && y > p[1] - (b.top || 0) - (b.now ? gap * .8 : gap * .2); });
};
cv.onpointermove = e => { over = under(e); cv.style.cursor = over ? "pointer" : ""; };
cv.onpointerleave = () => { over = null; };
cv.onclick = e => { const b = under(e); if (b) pick(b); };

pick(town[town.length - 1]);
new ResizeObserver(() => {
  const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
  place(); cam = aim(on); if (calm) { town.forEach(o => o.lit = +(o === on)); draw(); } else if (start !== null) draw();
}).observe(cv);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && start === null) start = time; go(); }, { threshold: .25 }).observe(cv);
}
