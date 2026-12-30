// Colombo at night, for the contact section. Paper planes carry messages to the Lotus Tower.
// The planes are only for show: the real ways to write are the links above the picture.
{
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cv = $("colombo"), c = cv.getContext("2d"), TAU = Math.PI * 2;
const hash = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return v - Math.floor(v); };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const hues = [[255, 92, 168], [166, 139, 255], [37, 194, 255], [63, 216, 192], [255, 180, 84]], hello = ["Ayubowan!", "Vanakkam!", "Hello!"];
const rgba = (k, a) => `rgba(${k.map(Math.round)},${a})`;

let W = 0, H = 0, z = 1, sea = 0, tx = 0, pod = 0, back, time = 0, visible = false, raf = 0, last = 0;
let planes = [], rings = [], pulse = 0, hue = 0, wait = .6, sent = 0, said = 0, words = "", lastSend = -9;
const stars = Array.from({ length: 80 }, (_, i) => [hash(i, 1), hash(i, 2) * .62, .5 + hash(i, 3)]);

const ball = (k, x, y, r, col, a) => { const g = k.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); k.fillStyle = g; k.fillRect(x - r, y - r, r * 2, r * 2); };

// The Altair: a stepped tower leaning on a straight one. Points are measured on a 0..465 high drawing.
let ax = 0, au = 1;
const A = (x, y) => [ax + (x - 200) * au, sea - (500 - y) * au], STEPS = 13;
const shape = (k, pts) => { k.beginPath(); pts.forEach(p => k.lineTo(...A(...p))); k.closePath(); };
const slope = []; for (let i = 0; i < STEPS; i++) { const at = j => [88 + 77 * j / STEPS, 466 - 381 * j / STEPS]; slope.push([at(i)[0], at(i)[1]], [at(i)[0] + 1, at(i + 1)[1]]); }
const leaning = [...slope, [165, 85], [215, 85], [215, 262], [164, 466]], straight = [[219, 466], [219, 35], [290, 35], [290, 466]];
const altair = k => {
  k.save(); shape(k, leaning); k.fillStyle = "#1c3a55"; k.fill(); k.clip();
  for (let y = 78, n = 0; y < 466; y += 13, n++) for (let x = 84; x < 216; x += 13) if (hash(x, n + 80) < .24) { const p = A(x + (n % 2) * 6.5, y); k.fillStyle = hash(x, n + 90) > .3 ? "rgba(255,218,150,.8)" : "rgba(160,220,255,.7)"; k.fillRect(p[0] - 1.1 * z, p[1] - 1.3 * z, 2.2 * z, 2.6 * z); }
  k.strokeStyle = "rgba(215,235,252,.62)"; k.lineWidth = z; k.beginPath();                // diamond pattern
  for (let i = -14; i < 24; i++) for (const s of [230, -170]) { k.moveTo(...A(80 + i * 21, 480)); k.lineTo(...A(80 + i * 21 + s, 80)); } k.stroke(); k.restore();
  shape(k, leaning); k.strokeStyle = "rgba(225,240,252,.75)"; k.lineWidth = 1.1 * z; k.stroke();
  shape(k, straight); k.fillStyle = "#234663"; k.fill(); k.strokeStyle = "rgba(205,230,250,.55)"; k.lineWidth = .9 * z; k.stroke();
  for (let i = 0; i < 6; i++) for (let j = 0; j < 33; j++) { const p = A(224.5 + i * 11, 42 + j * 12.8), v = hash(i + 700, j); k.fillStyle = v < .42 ? "rgba(255,222,155,.85)" : v < .55 ? "rgba(160,220,255,.75)" : "rgba(8,20,34,.7)"; k.fillRect(p[0], p[1], 6.4 * au, 7.4 * au); }
  k.strokeStyle = "#cfe3f2"; k.lineWidth = 1.6 * z; k.beginPath(); k.moveTo(...A(206, 240)); k.lineTo(...A(222, 240)); k.moveTo(...A(206, 292)); k.lineTo(...A(222, 292)); k.stroke();
  shape(k, [[68, 500], [68, 466], [313, 466], [313, 500]]); k.fillStyle = "#2b4c68"; k.fill(); const p = A(74, 474); k.fillStyle = "rgba(255,218,150,.7)"; for (let i = 0; i < 18; i++) k.fillRect(p[0] + i * 13 * au, p[1], 8 * au, 5 * au);
};
// Light climbs its edges, and it flashes with the Lotus Tower when a plane lands
const altairLights = col => {
  const edge = [slope.map((p, i) => [p[0], p[1]]), [[290, 466], [290, 35]]]; c.lineWidth = 1.8 * z;
  if (pulse > .03) { c.strokeStyle = rgba(col, pulse * .9); shape(c, leaning); c.stroke(); shape(c, straight); c.stroke(); }
  for (const [n, e] of edge.entries()) { const u = ((time * .22 + n * .5) % 1.25), at = v => { const f = clamp(v) * (e.length - 1), i = Math.min(Math.floor(f), e.length - 2), t = f - i; return A(mix(e[i][0], e[i + 1][0], t), mix(e[i][1], e[i + 1][1], t)); }; for (let j = 0; j < 12; j++) { const v = u - j * .013; if (v < 0 || v > 1) continue; const p = at(v); c.fillStyle = `rgba(255,240,200,${.9 * (1 - j / 12)})`; c.beginPath(); c.arc(p[0], p[1], 1.6 * z, 0, TAU); c.fill(); } }
  const p = A(254, 31); ball(c, p[0], p[1], 8 * z, [255, 90, 90], .35 + .6 * Math.max(0, Math.sin(time * 2 + 2)));
};

// The city itself is painted once per size
const build = () => {
  const d = Math.min(devicePixelRatio || 1, 2); back = document.createElement("canvas"); back.width = W * d; back.height = sea * d;
  const k = back.getContext("2d"); k.scale(d, d);
  ball(k, tx, sea, W * .5, [70, 90, 190], .3); ball(k, W * .3, sea, W * .4, [255, 150, 80], .13);
  const house = (x, w, h, tone, seed, lit) => {
    k.fillStyle = tone; k.fillRect(x, sea - h, w, h);
    const cell = 6 * z; for (let i = 0; (i + 1) * cell < w - 2; i++) for (let j = 0; (j + 1) * cell * 1.3 < h - 4; j++) if (hash(seed + i * 3.1, j + 7) < lit) { k.fillStyle = hash(seed + i, j + 40) > .3 ? "rgba(255,214,140,.62)" : "rgba(150,215,255,.55)"; k.fillRect(x + 3 + i * cell, sea - h + 5 + j * cell * 1.3, 2.6 * z, 3.4 * z); }
  };
  const low = (x, w, h) => x + w > ax - 62 * z && x < ax + 48 * z ? Math.min(h, 13) : h;            // keep the sky clear behind the Altair
  for (let x = -10, i = 0; x < W; i++) { const w = (22 + hash(i, 50) * 34) * z; house(x, w, low(x, w, 30 + hash(i, 51) * 78) * z, "#0c1a2b", i * 9, .1); x += w * .9; }
  for (let x = W * .2, i = 0; x < W + 10; i++) { const w = (26 + hash(i, 60) * 30) * z, near = Math.abs(x + w / 2 - tx) < 44 * z; house(x, w, low(x, w, near ? 16 : 24 + hash(i, 61) * 84) * z, "#112438", 200 + i * 9, .34); x += w + hash(i, 62) * 9 * z; }
  for (const s of [0, 1]) {                                           // the twin towers of the World Trade Center
    const x = W * (W < 560 ? .25 : W < 800 ? .34 : .37) + s * 38 * z, w = 28 * z, h = 122 * z; house(x, w, h, "#16304a", 500 + s * 60, .42);
    k.fillStyle = "#1d3d5c"; k.beginPath(); k.moveTo(x, sea - h); k.lineTo(x + w / 2, sea - h - 16 * z); k.lineTo(x + w, sea - h); k.fill(); k.fillRect(x + w / 2 - 1, sea - h - 30 * z, 2, 16 * z);
  }
  altair(k);
  const lx = W * .1; k.fillStyle = "#1d3f3f"; k.beginPath(); k.moveTo(0, sea); k.lineTo(0, sea - 22 * z); k.quadraticCurveTo(lx, sea - 34 * z, lx + 66 * z, sea); k.fill();   // headland and lighthouse
  k.fillStyle = "#dfe9f2"; k.beginPath(); k.moveTo(lx - 7 * z, sea - 24 * z); k.lineTo(lx - 4.5 * z, sea - 84 * z); k.lineTo(lx + 4.5 * z, sea - 84 * z); k.lineTo(lx + 7 * z, sea - 24 * z); k.fill();
  k.fillStyle = "#2b4a68"; for (const y of [38, 58]) k.fillRect(lx - 7 * z, sea - (y + 9) * z, 14 * z, 8 * z); k.fillRect(lx - 7 * z, sea - 87 * z, 14 * z, 3 * z);
  k.fillStyle = "#ffe9b0"; k.fillRect(lx - 3.5 * z, sea - 94 * z, 7 * z, 7 * z); k.fillStyle = "#2b4a68"; k.beginPath(); k.arc(lx, sea - 94 * z, 5 * z, Math.PI, 0); k.fill();
  const g = k.createLinearGradient(tx - 12 * z, 0, tx + 12 * z, 0); g.addColorStop(0, "#2d6d68"); g.addColorStop(.45, "#8fe0c8"); g.addColorStop(1, "#1d4a52");   // Lotus Tower stem
  k.fillStyle = g; k.beginPath(); k.moveTo(tx - 20 * z, sea); k.quadraticCurveTo(tx - 7 * z, sea - 34 * z, tx - 5.5 * z, pod + 20 * z); k.lineTo(tx + 5.5 * z, pod + 20 * z); k.quadraticCurveTo(tx + 7 * z, sea - 34 * z, tx + 20 * z, sea); k.fill();
};

const lotus = () => {
  const n = Math.floor(hue) % hues.length, f = clamp((hue % 1) * 3 - 2), col = hues[n].map((v, i) => mix(v, hues[(n + 1) % hues.length][i], f)), base = pod + 24 * z;
  ball(c, tx, pod, (74 + pulse * 60) * z, col, .34 + pulse * .4);
  c.strokeStyle = "#cfe6f2"; c.lineWidth = 2.6 * z; c.beginPath(); c.moveTo(tx, pod - 24 * z); c.lineTo(tx, pod - 52 * z); c.stroke(); c.lineWidth = 1.3 * z; c.beginPath(); c.moveTo(tx, pod - 50 * z); c.lineTo(tx, pod - 76 * z); c.stroke();
  ball(c, tx, pod - 76 * z, 9 * z, [255, 90, 90], .4 + .6 * Math.max(0, Math.sin(time * 2.4)));
  c.fillStyle = "#123248"; c.beginPath(); c.ellipse(tx, pod - 14 * z, 13 * z, 14 * z, 0, 0, TAU); c.fill();
  for (const [a, len, w, l] of [[-.62, 42, 11, .5], [.62, 42, 11, .42], [-.32, 46, 12, .72], [.32, 46, 12, .62], [0, 47, 12, .95]]) {
    c.save(); c.translate(tx, base); c.rotate(a); const L = len * z, B = w * z, g = c.createLinearGradient(0, 0, 0, -L), wave = .75 + .25 * Math.sin(time * 2.5 + a * 6);
    g.addColorStop(0, rgba(col.map(v => v * .35), 1)); g.addColorStop(1, rgba(col.map(v => mix(v * l, 255, pulse * .55 + l * .16)), 1)); c.globalAlpha = .82 + wave * .18; c.fillStyle = g;
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-B * 1.5, -L * .35, -B * .9, -L * .8, 0, -L); c.bezierCurveTo(B * .9, -L * .8, B * 1.5, -L * .35, 0, 0); c.fill(); c.strokeStyle = "rgba(255,255,255,.28)"; c.lineWidth = .9; c.stroke(); c.restore();
  }
  for (let i = 0; i < 9; i++) { const u = (time * .35 + i / 9) % 1; c.fillStyle = rgba(col, .9 * Math.sin(u * Math.PI)); c.fillRect(tx - 1.5 * z, mix(sea - 12 * z, base, u), 3 * z, 5 * z); }   // lights running up the stem
  return col;
};

const beam = () => {
  const x = W * .1, y = sea - 91 * z, a = time * .7, s = Math.sin(a), L = W * .42 * s, wide = 10 + 22 * Math.abs(s);
  const g = c.createLinearGradient(x, 0, x + L, 0); g.addColorStop(0, "rgba(255,236,180,.5)"); g.addColorStop(1, "rgba(255,236,180,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(x, y - 1.5); c.lineTo(x + L, y - wide * z); c.lineTo(x + L, y + wide * .6 * z); c.lineTo(x, y + 1.5); c.fill();
  ball(c, x, y, (15 + 26 * Math.max(0, Math.cos(a)) ** 6) * z, [255, 236, 180], .75);
};

const train = () => {                                                 // the coast line train
  const u = (time * .045 + .35) % 1.5, x0 = W * 1.1 - u * W * 1.5, y = sea - 5 * z; c.fillStyle = "#0a1622"; c.fillRect(0, sea - 5 * z, W, 5 * z);
  for (let i = 0; i < 6; i++) { const x = x0 + i * 27 * z; c.fillStyle = i ? "#8c2f3a" : "#b43f46"; c.beginPath(); c.roundRect(x, y - 11 * z, 25 * z, 11 * z, i ? 2 : [7 * z, 2, 2, 2]); c.fill(); c.fillStyle = "#ffe2a0"; for (let j = 0; j < 4; j++) c.fillRect(x + (4 + j * 5) * z, y - 8 * z, 3 * z, 3.6 * z); }
  ball(c, x0, y - 5 * z, 20 * z, [255, 236, 180], .6);
};

const water = col => {
  const deep = H - sea, d = back.width / W; let g = c.createLinearGradient(0, sea, 0, H); g.addColorStop(0, "#0b2036"); g.addColorStop(1, "#080b11"); c.fillStyle = g; c.fillRect(0, sea, W, deep);
  for (let y = 0; y < deep; y += 3) { const src = sea - y * 1.9 - 4, a = .42 * (1 - y / deep); if (src < 0) break; c.globalAlpha = a; c.drawImage(back, 0, src * d, back.width, 4 * d, Math.sin(y * .32 - time * 1.9) * (1 + y * .06), sea + y, W, 3); } c.globalAlpha = 1;
  const streak = (x, k, a, w) => { for (let y = 2; y < deep; y += 5) { const n = w * (.5 + y / deep) * (.6 + .4 * Math.sin(y * 1.7 + time * 3)); c.fillStyle = rgba(k, a * (1 - y / deep)); c.fillRect(x - n / 2 + Math.sin(y * .4 - time * 2) * 3, sea + y, n, 2); } };
  streak(tx, col, .55 + pulse * .4, 40 * z); streak(W * .24, [230, 240, 255], .34, 46 * z); streak(W * .1, [255, 236, 180], .3, 14 * z);
  for (let i = 0; i < 2; i++) {                                       // oruwa fishing boats with a lantern
    const x = W * (i ? .8 : .36) + Math.sin(time * .16 + i * 3) * 26, y = sea + deep * (i ? .62 : .42) + Math.sin(time * 1.3 + i) * 1.6, s = (i ? 1.25 : .9) * z; c.save(); c.translate(x, y); c.rotate(Math.sin(time * 1.1 + i * 2) * .04); c.scale(s, s);
    ball(c, 13, -13, 24, [255, 190, 100], .5); c.fillStyle = "#04090f"; c.beginPath(); c.moveTo(-26, -5); c.quadraticCurveTo(0, 8, 28, -7); c.lineTo(22, 3); c.quadraticCurveTo(0, 9, -21, 3); c.fill(); c.fillStyle = "#d8c4a0"; c.beginPath(); c.moveTo(-2, -36); c.quadraticCurveTo(-20, -20, -17, -4); c.lineTo(0, -3); c.fill(); c.fillStyle = "#ffdf9c"; c.fillRect(11.5, -15, 3, 4); c.restore();
  }
};

const palm = (x, h, lean) => {
  const sway = Math.sin(time * .8 + x) * .05, hx = x + lean * h, hy = H - h; c.strokeStyle = "#03070c"; c.lineCap = "round"; c.lineWidth = 7 * z; c.beginPath(); c.moveTo(x, H + 6); c.quadraticCurveTo(x + lean * h * .15, H - h * .6, hx, hy); c.stroke(); c.lineCap = "butt"; c.fillStyle = "#03070c";
  for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * .62 + sway * (1 + i % 3), L = h * .42, ex = hx + Math.cos(a) * L, ey = hy + Math.sin(a) * L * .7 + L * .3, mx = hx + Math.cos(a) * L * .55, my = hy + Math.sin(a) * L * .85; c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(mx, my - 5 * z, ex, ey); c.quadraticCurveTo(mx, my + 13 * z, hx, hy); c.fill(); }
};

const where = (p, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * p.a[i] + 3 * u * u * t * p.b[i] + 3 * u * t * t * p.d[i] + t * t * t * p.e[i]); };
const paper = p => {
  const [x, y] = where(p, p.t), q = where(p, Math.min(1, p.t + .02)), s = mix(17, 7, p.t) * z, dir = q[0] < x ? -1 : 1, a = Math.atan2(q[1] - y, Math.abs(q[0] - x) + .001);
  for (let i = 1; i < 16; i++) { const t = p.t - i * .02; if (t < 0) break; const r = where(p, t); c.fillStyle = `rgba(190,230,255,${.55 * (1 - i / 16)})`; c.beginPath(); c.arc(r[0], r[1], 1.5 * z, 0, TAU); c.fill(); }
  c.save(); c.translate(x, y); c.scale(dir, 1); c.rotate(a + Math.sin(time * 5 + p.seed) * .07); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s, -s * .62); c.lineTo(-s * .55, 0); c.fill(); c.fillStyle = "#9fc4e2"; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s * .55, 0); c.lineTo(-s * .7, s * .5); c.fill(); c.fillStyle = "#d8e9f7"; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s, s * .16); c.lineTo(-s * .55, 0); c.fill(); c.restore();
};
const send = (x, y, mine) => {
  const e = [tx, pod - 4 * z], side = x < tx ? 1 : -1, r = hash(++sent, 77);
  planes.push({ a: [x, y], b: [x + side * W * .16, y - H * (.1 + r * .22) + (y < 0 ? H * .4 : 0)], d: [tx - side * W * (.05 + r * .14), pod - H * (.05 + r * .2)], e, t: 0, speed: mine ? .5 : .24, mine, seed: r * 9 }); if (planes.length > 14) planes.shift();
};
const arrive = p => { pulse = 1; hue = Math.floor(hue) + 1; for (let i = 0; i < 2; i++) rings.push({ t: -i * .22 }); if (p.mine) { words = hello[said++ % hello.length]; lastSend = time; } };

const greet = () => {
  const age = time - lastSend, a = calm ? 1 : clamp(age * 5) * clamp((2.8 - age) * 2); if (a <= 0 || !words) return;
  c.globalAlpha = a; c.font = `700 ${Math.round(clamp(20 * z, 16, 22))}px Inter, system-ui, sans-serif`; const w = c.measureText(words).width + 30, x = Math.min(tx + 46 * z + w / 2, W - w / 2 - 6), y = pod - 44 * z - (1 - clamp(age * 4)) * -10;
  c.fillStyle = "#f4f9ff"; c.beginPath(); c.roundRect(x - w / 2, y - 20, w, 40, 20); c.fill(); c.beginPath(); c.moveTo(x - w / 2 + 14, y + 14); c.lineTo(x - w / 2 - 6, y + 30); c.lineTo(x - w / 2 + 30, y + 18); c.fill(); c.fillStyle = "#08131f"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(words, x, y + 1); c.globalAlpha = 1;
};

const draw = () => {
  c.clearRect(0, 0, W, H);
  for (const [x, y, s] of stars) { c.fillStyle = `rgba(205,230,255,${.2 + .5 * Math.abs(Math.sin(time * s * .8 + x * 50))})`; c.fillRect(x * W, y * H, s * 1.7, s * 1.7); }
  const mx = W * .24, my = H * .2, r = 21 * z; ball(c, mx, my, r * 4.5, [210, 228, 255], .3); c.fillStyle = "#eaf2fb"; c.beginPath(); c.arc(mx, my, r, 0, TAU); c.fill(); c.fillStyle = "rgba(150,175,205,.35)"; for (const [x, y, s] of [[-.3, -.2, .24], [.32, .2, .3], [-.12, .45, .16]]) { c.beginPath(); c.arc(mx + x * r, my + y * r, s * r, 0, TAU); c.fill(); }
  c.drawImage(back, 0, 0, W, sea); beam(); const col = lotus(); altairLights(col); train(); water(col);
  for (const q of rings) if (q.t > 0) { c.beginPath(); c.arc(tx, pod, (22 + q.t * 150) * z, 0, TAU); c.strokeStyle = rgba(col, (1 - q.t) * .8); c.lineWidth = 2.4; c.stroke(); }
  palm(W * .96, 150 * z, -.22); if (W > 560) palm(W * .9, 104 * z, .16);
  planes.forEach(paper); greet();
};
const loop = t => {
  const dt = Math.min((t - last) / 1000, .05); last = t; time += dt; pulse *= Math.exp(-dt * 1.8); if ((hue % 1) < .99) hue += dt * .1;
  if ((wait -= dt) <= 0) { const n = sent, left = hash(n, 5) > .3; send(left ? -20 : W + 20, H * (.08 + hash(n, 6) * .4), !n); wait = 2.6 + hash(n, 8) * 2; }
  planes = planes.filter(p => { p.t += dt * p.speed; if (p.t < 1) return true; arrive(p); }); rings = rings.filter(q => (q.t += dt * .7) < 1); draw(); raf = visible ? requestAnimationFrame(loop) : 0;
};
const go = () => { if (visible && !raf && !calm) raf = requestAnimationFrame(t => { last = t; loop(t); }); };
const throwOne = (x, y) => { if (!W) return; if (calm) { words = hello[said++ % hello.length]; draw(); } else if (planes.filter(p => p.mine).length < 7) send(x, y, true); };

cv.onclick = e => { const r = cv.getBoundingClientRect(); throwOne(e.clientX - r.left, e.clientY - r.top); };
document.querySelectorAll("#reach a").forEach(a => { const fly = () => { const r = a.getBoundingClientRect(); throwOne(r.left + r.width / 2 - cv.getBoundingClientRect().left, -14); }; a.addEventListener("pointerenter", fly); a.addEventListener("focus", () => a.matches(":focus-visible") && fly()); });

const clock = () => { $("clock").textContent = `It's ${new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Colombo", hour: "numeric", minute: "2-digit" }).toLowerCase()} in Colombo now.`; };
clock(); setInterval(clock, 10000);

new ResizeObserver(() => {
  const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
  z = clamp(H / 440, .72, 1.15); sea = Math.round(H * .74); tx = W * (W < 560 ? .55 : .68); pod = H * .31; planes = []; ax = W * (W < 560 ? .75 : .54); au = 204 * z / 465; build();
  if (calm) { planes = []; send(W * .12, H * .5, true); planes[0].t = .4; } draw();
}).observe(cv);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; go(); }, { threshold: .2 }).observe(cv);
}
