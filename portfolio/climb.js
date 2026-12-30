// The climb: every entry in SITE.education is a camp on the mountain, oldest at the bottom.
// The newest one is the highest camp so far. The peak above it is always still ahead, and
// after the newest camp the climber keeps going. Certificates are the stars.
{
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cv = $("climb"), c = cv.getContext("2d"), TAU = Math.PI * 2;
const hash = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return v - Math.floor(v); };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const colours = ["#ffb454", "#ff8f70", "#a68bff", "#6fa8ff", "#25c2ff", "#3fd8c0"], TOP = .14, FOOT = .97, PEAK = .56;

// Shape of the mountain, in 0..1 units
const left = y => PEAK - (y - TOP) / (FOOT - TOP) * (PEAK + .06), right = y => PEAK + (y - TOP) / (FOOT - TOP) * (1.06 - PEAK);
const aurora = document.createElement("canvas"), a2 = aurora.getContext("2d"); aurora.width = 64; aurora.height = 48;
const n = SITE.education.length, rows = [...document.querySelectorAll("#study button")];
const camps = SITE.education.map((e, i) => ({ date: e[2], row: rows[i] })).reverse();
camps.forEach((k, i) => {
  const t = i / (n - 1); k.i = i; k.col = i === n - 1 ? "#ffd257" : colours[i % colours.length]; k.y = mix(.885, .37, t);
  k.x = mix(left(k.y), right(k.y), i % 2 ? .68 : .27); k.lit = 0;
});
const trail = [];                                                     // smooth path through the camps
const stops = [...camps, { x: PEAK, y: TOP }];
for (let i = 0; i < n; i++) {
  const p = [stops[Math.max(0, i - 1)], stops[i], stops[i + 1], stops[Math.min(n, i + 2)]];
  for (let s = 0; s < 40; s++) {
    const t = s / 40, f = k => .5 * (2 * p[1][k] + (p[2][k] - p[0][k]) * t + (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * t * t + (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * t ** 3);
    const y = Math.max(TOP, f("y")), m = Math.min(.03, (right(y) - left(y)) * .3); trail.push([clamp(f("x"), left(y) + m, right(y) - m), y]);
  }
}
trail.push([PEAK, TOP]);
const at = u => { const k = clamp(u, 0, n) * 40, i = Math.min(Math.floor(k), trail.length - 2), f = k - i; return [mix(trail[i][0], trail[i + 1][0], f) * W, mix(trail[i][1], trail[i + 1][1], f) * H]; };

const ON = .5;                                                        // how far past the newest camp the climber gets
let W = 0, H = 0, size = 1, rock, time = 0, pos = calm ? n - 1 + ON : 0, goal = n - 1, face = 1, on = -1, tour = !calm, rest = .9, visible = false, raf = 0, last = 0, bits = [], started = calm;
const snow = Array.from({ length: 46 }, (_, i) => [hash(i, 1), hash(i, 2), .5 + hash(i, 3)]);
const sky = Array.from({ length: 70 }, (_, i) => [hash(i, 5), hash(i, 6) * .7, .5 + hash(i, 7)]);

// The rock is drawn once per size
const carve = () => {
  const d = Math.min(devicePixelRatio || 1, 2); rock = document.createElement("canvas"); rock.width = W * d; rock.height = H * d;
  const k = rock.getContext("2d"); k.scale(d, d); k.lineJoin = "round";
  for (let layer = 0; layer < 2; layer++) {                           // far ridges
    k.beginPath(); k.moveTo(0, H);
    for (let i = 0; i <= 14; i++) k.lineTo(i / 14 * W, H * (.42 + layer * .17 + (hash(i, 20 + layer) - .5) * .24));
    k.lineTo(W, H); k.fillStyle = layer ? "#0d1d2c" : "#0b1622"; k.fill();
  }
  const R = 11, grid = [];
  for (let r = 0; r <= R; r++) {
    const y = mix(TOP, FOOT + .05, (r / R) ** .95), m = r + 1;
    grid.push(Array.from({ length: m }, (_, i) => { const e = i === 0 || i === m - 1, j = r && r < R ? .035 : 0; return [(mix(left(y), right(y), m > 1 ? i / (m - 1) : 0) + (hash(r, i) - .5) * (e ? j * .9 : j * 1.7)) * W, (y + (hash(i, r + 9) - .5) * j * 1.3) * H]; }));
  }
  const face3 = (a, b, d3, r, seed) => {
    const slope = clamp(.5 + ((a[0] + b[0] + d3[0]) / 3 / W - PEAK) * -.75), v = clamp(slope * .72 + hash(seed, r) * .34), cap = r < 2 ? 1 : r < 4 ? (hash(seed, r + 3) > .45 ? .75 : .15) : 0;
    const col = [mix(mix(13, 44, v), mix(120, 226, v), cap), mix(mix(28, 82, v), mix(160, 240, v), cap), mix(mix(44, 116, v), mix(190, 250, v), cap)].map(Math.round);
    k.beginPath(); k.moveTo(...a); k.lineTo(...b); k.lineTo(...d3); k.closePath(); k.fillStyle = `rgb(${col})`; k.fill(); k.strokeStyle = cap > .5 ? "rgba(255,255,255,.12)" : "rgba(90,190,235,.13)"; k.lineWidth = 1; k.stroke();
  };
  for (let r = 0; r < R; r++) for (let i = 0; i <= r; i++) { face3(grid[r][i], grid[r + 1][i], grid[r + 1][i + 1], r, i * 2); if (i < r) face3(grid[r][i], grid[r][i + 1], grid[r + 1][i + 1], r, i * 2 + 1); }
  const fade = k.createLinearGradient(0, H * .74, 0, H); fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, "#000");
  k.globalCompositeOperation = "destination-out"; k.fillStyle = fade; k.fillRect(0, 0, W, H);
};

const path = (from, to) => { c.beginPath(); for (let u = from; u <= to + .001; u += .025) { const p = at(Math.min(u, to)); u === from ? c.moveTo(...p) : c.lineTo(...p); } };
const glow = (x, y, r, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, "transparent"); c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; };

const heavens = () => {
  for (const [x, y, s] of sky) { c.fillStyle = `rgba(190,225,255,${.18 + .3 * Math.abs(Math.sin(time * s + x * 40))})`; c.fillRect(x * W, y * H, s * 1.6, s * 1.6); }
  const w = aurora.width, h = aurora.height; a2.clearRect(0, 0, w, h);  // northern lights: painted tiny, then stretched so they stay soft
  for (let b = 0; b < 2; b++) for (let i = 0; i < w; i++) {
    const u = i / w * 36, y = h * (.3 + b * .18 + Math.sin(u * .28 + time * .35 + b * 2) * .1), t = h * (.4 + .14 * Math.sin(u * .7 + time * .8)), g = a2.createLinearGradient(0, y - t * .6, 0, y + t * .4), a = .2 + .1 * Math.sin(u * .5 - time * .6);
    g.addColorStop(0, "rgba(40,220,190,0)"); g.addColorStop(.65, b ? `rgba(150,110,255,${a})` : `rgba(40,220,190,${a})`); g.addColorStop(1, "rgba(150,110,255,0)"); a2.fillStyle = g; a2.fillRect(i, y - t * .6, 1, t);
  }
  c.imageSmoothingQuality = "high"; c.drawImage(aurora, 0, 0, W, H * .5);
  const m = SITE.certificates.length, st = SITE.certificates.map((_, i) => [W * (.1 + i * .1), H * (.17 - (i % 2) * .065 + i * .015)]);
  c.beginPath(); st.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.strokeStyle = "rgba(255,225,150,.3)"; c.lineWidth = 1; c.stroke();
  st.forEach(([x, y], i) => {
    const s = size * (6 + 1.6 * Math.sin(time * 1.5 + i * 2)); glow(x, y, s * 4, "#ffdf8a", .45); c.beginPath();
    for (let k = 0; k < 8; k++) { const r = k % 2 ? s * .28 : s, a = k * TAU / 8 - Math.PI / 2; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fillStyle = "#fff1c9"; c.fill();
  });
};

const camp = k => {
  const x = k.x * W, y = k.y * H, s = size * 15; if (k.lit > .02) glow(x, y - s * .3, s * (3.4 + .3 * Math.sin(time * 5 + k.i)), k.col, .5 * k.lit);
  c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s * 1.15, y + s * .3); c.lineTo(x - s * 1.15, y + s * .3); c.closePath(); c.fillStyle = "#1b2c3d"; c.fill(); c.globalAlpha = .2 + k.lit * .8; c.fillStyle = k.col; c.fill(); c.globalAlpha = 1; c.strokeStyle = "rgba(235,246,255,.75)"; c.lineWidth = 1.4; c.stroke();
  c.beginPath(); c.moveTo(x, y - s * .62); c.lineTo(x + s * .36, y + s * .3); c.lineTo(x - s * .36, y + s * .3); c.closePath(); c.fillStyle = k.lit > .4 ? "#fff3d6" : "#0a1420"; c.fill();
};

const hiker = moving => {
  const [x, y0] = at(pos), s = size * 11, gait = moving ? pos * 26 : 0, y = y0 - (moving ? Math.abs(Math.sin(gait)) * 1.6 : 0), hip = y - s * .95, neck = y - s * 1.95;
  c.save(); c.globalCompositeOperation = "lighter";                   // head torch
  const g = c.createRadialGradient(x, neck, 0, x, neck, s * 7); g.addColorStop(0, "rgba(255,238,190,.5)"); g.addColorStop(1, "transparent"); c.fillStyle = g; c.beginPath(); c.moveTo(x, neck); c.arc(x, neck, s * 7, face > 0 ? -.5 : Math.PI - .28, face > 0 ? .28 : Math.PI + .5); c.closePath(); c.fill(); c.restore();
  const limb = (a, b, w, col) => { c.strokeStyle = col; c.lineWidth = w * size; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }; c.lineCap = "round";
  const st = Math.sin(gait) * s * .5; limb([x, hip], [x + st, y0], 3.4, "#0b1520"); limb([x, hip], [x - st, y0], 3.4, "#22384c");
  c.fillStyle = "#ff8f3c"; c.beginPath(); c.roundRect(x - face * s * .62 - s * .3, neck + s * .02, s * .6, s * .95, 3); c.fill();
  limb([x, hip], [x, neck + s * .2], 6.4, "#f4f9ff"); const hand = [x + face * s * .72, neck + s * .75]; limb([x, neck + s * .35], hand, 2.8, "#f4f9ff"); limb([hand[0], hand[1] - s * .5], [hand[0] + face * s * .12 + st * .25, y0], 1.6, "#d3b98a");
  c.beginPath(); c.arc(x, neck - s * .18, s * .36, 0, TAU); c.fillStyle = "#e8b58c"; c.fill(); c.beginPath(); c.arc(x, neck - s * .24, s * .38, Math.PI, 0); c.fillStyle = "#25c2ff"; c.fill(); c.lineCap = "butt";
};

// The peak is what comes next: drifting cloud, a beacon and a flag that is still only an outline
const peak = () => {
  const x = PEAK * W, y = TOP * H, s = size * 15, h = s * 2.1, fly = s * 3.1, wave = i => Math.sin(time * 4 - i * .6) * i * .3 * size, beat = .5 + .5 * Math.sin(time * 1.8);
  glow(x, y - s * .4, s * (4 + beat), "#ffd257", .3 + beat * .25);
  for (let i = 0; i < 7; i++) { const u = (hash(i, 31) + time * .012 * (1 + hash(i, 32))) % 1; c.save(); c.translate(x + (u - .5) * W * .5, H * (TOP + .075 + hash(i, 33) * .05)); c.scale(1, .3); glow(0, 0, W * .1, "#c9def0", .3 * Math.sin(u * Math.PI)); c.restore(); }
  c.strokeStyle = "#e9f3fb"; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x, y + 2); c.lineTo(x, y - h); c.stroke();
  c.beginPath(); c.moveTo(x, y - h); for (let i = 1; i <= 10; i++) c.lineTo(x + fly * i / 10, y - h + wave(i)); for (let i = 10; i >= 0; i--) c.lineTo(x + fly * i / 10, y - h + s * 1.3 + wave(i)); c.closePath();
  c.fillStyle = "rgba(255,210,87,.12)"; c.fill(); c.setLineDash([4, 3]); c.strokeStyle = "#ffd257"; c.lineWidth = 1.5; c.stroke(); c.setLineDash([]);
  c.fillStyle = "#ffe08a"; c.font = `700 ${Math.max(12, Math.round(s * .85))}px Inter, system-ui, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Next", x + fly * .5, y - h + s * .7 + wave(5));
};

const tag = k => {
  c.font = "600 15px Inter, system-ui, sans-serif"; const w = c.measureText(k.date).width + 24, way = k.i % 2 ? 1 : -1, beside = k.x * W + way * (size * 24 + w / 2);
  const fits = k.i === n - 1 || (beside - w / 2 > 4 && beside + w / 2 < W - 4), x = clamp(fits ? beside : k.x * W, w / 2 + 4, W - w / 2 - 4), y = k.y * H - (fits ? size * 4 : size * 44);
  c.beginPath(); c.roundRect(x - w / 2, y - 15, w, 30, 15); c.fillStyle = "#080b11e6"; c.fill(); c.strokeStyle = k.col; c.lineWidth = 1.5; c.stroke(); c.fillStyle = "#eef4fb"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(k.date, x, y + 1);
};

const cheer = k => {                                                  // sparks at a camp, graduation caps at the newest one
  const top = k.i === n - 1;
  for (let i = 0; i < (top ? 16 : 12); i++) bits.push({ x: k.x * W, y: k.y * H - size * 12, vx: (hash(i, time) - .5) * (top ? 230 : 110) * size, vy: -(top ? 150 + hash(i, time + 2) * 170 : 40 + hash(i, time + 2) * 80) * size, a: hash(i, 4) * 6, spin: (hash(i, 8) - .5) * 9, life: top ? 2.6 : .9, cap: top, col: top ? colours[i % 6] : k.col });
};
const scatter = dt => {
  bits = bits.filter(b => (b.life -= dt) > 0);
  for (const b of bits) {
    b.vy += (b.cap ? 210 : 120) * size * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.spin * dt; c.save(); c.globalAlpha = clamp(b.life * 1.6); c.translate(b.x, b.y);
    if (b.cap) { c.rotate(Math.sin(b.a) * .7); const s = size * 9; c.fillStyle = "#101a26"; c.fillRect(-s * .5, 0, s, s * .5); c.beginPath(); c.moveTo(-s, 0); c.lineTo(0, -s * .45); c.lineTo(s, 0); c.lineTo(0, s * .45); c.closePath(); c.fillStyle = "#2b3f55"; c.fill(); c.strokeStyle = b.col; c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(s * .8, s * .2); c.lineTo(s * .8, s * .85); c.strokeStyle = "#ffd257"; c.stroke(); }
    else { c.fillStyle = b.col; c.fillRect(-1.5, -1.5, 3, 3); }
    c.restore();
  }
};

const mark = i => { if (i === on) return; on = i; camps.forEach(k => k.row.setAttribute("aria-pressed", k.i === i)); };
const draw = (dt = 0, moving = false) => {
  c.clearRect(0, 0, W, H); heavens(); c.drawImage(rock, 0, 0, W, H);
  c.setLineDash([2, 7]); c.lineCap = "round"; path(0, n); c.strokeStyle = "rgba(225,240,252,.5)"; c.lineWidth = 2.2; c.stroke(); c.setLineDash([]);
  if (pos > .02) { path(0, pos); c.strokeStyle = "rgba(37,194,255,.25)"; c.lineWidth = 9 * size; c.stroke(); c.strokeStyle = "#8fe3ff"; c.lineWidth = 2.6; c.stroke(); }
  c.lineCap = "butt"; peak(); camps.forEach(camp); hiker(moving); scatter(dt);
  for (const [x, y, s] of snow) { const fx = (x + time * .012 * s + Math.sin(time * .6 + y * 20) * .01) % 1, fy = (y + time * .035 * s) % 1; c.fillStyle = `rgba(235,246,255,${.45 * s * (1 - fy)})`; c.beginPath(); c.arc(fx * W, fy * H, s * 1.3, 0, TAU); c.fill(); }
  if (on >= 0) tag(camps[on]);
};
const loop = t => {
  const dt = Math.min((t - last) / 1000, .05); last = t; time += dt; let moving = false;
  if (rest > 0) rest -= dt;
  else if (!tour && goal === n - 1 && pos >= n - 1) {                 // still climbing
    const was = at(pos)[0]; pos += (n - 1 + ON - pos) * dt * .3; moving = n - 1 + ON - pos > .03; const dx = at(pos)[0] - was; if (Math.abs(dx) > .004) face = Math.sign(dx);
  } else if (Math.abs(goal - pos) > .001) {
    const stop = tour ? Math.min(n - 1, Math.floor(pos + 1.001)) : goal, speed = tour ? .95 : Math.max(1.4, Math.abs(goal - pos) * 1.6), d = clamp(stop - pos, -speed * dt, speed * dt), was = at(pos)[0];
    pos += d; moving = true; const dx = at(pos)[0] - was; if (Math.abs(dx) > .02) face = Math.sign(dx);
    if (Math.abs(stop - pos) < .002) { pos = stop; mark(Math.round(pos)); cheer(camps[on]); if (tour) { rest = .55; if (pos >= n - 1) tour = false; } }
  }
  const k = 1 - Math.exp(-dt * 6); camps.forEach(o => o.lit += ((o.i <= pos + .01) * (o.i === on ? 1 : .6) - o.lit) * k); draw(dt, moving); raf = visible ? requestAnimationFrame(loop) : 0;
};
const go = () => { if (visible && !raf && !calm) raf = requestAnimationFrame(t => { last = t; loop(t); }); };
const walk = i => { tour = false; rest = 0; goal = i; mark(i); if (Math.abs(pos - i) < .001 || (i === n - 1 && pos > i)) cheer(camps[i]); if (calm) { pos = i === n - 1 ? i + ON : i; camps.forEach(k => k.lit = k.i === i ? 1 : k.i < i ? .6 : 0); bits = []; draw(); } };
camps.forEach(k => k.row.onclick = () => walk(k.i));

const near = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return camps.find(k => Math.hypot(k.x * W - x, k.y * H - 6 * size - y) < 34 * size); };
cv.onpointermove = e => cv.style.cursor = near(e) ? "pointer" : "";
cv.onclick = e => { const k = near(e); if (k) walk(k.i); };

mark(calm ? n - 1 : 0); if (calm) camps.forEach(k => k.lit = k.i === n - 1 ? 1 : .6);
new ResizeObserver(() => {
  const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
  size = clamp(W / 640, .78, 1.15); carve(); draw();
}).observe(cv);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; go(); }, { threshold: .35 }).observe(cv);
}
