// The top of the page: hundreds of small pentagons that build whatever the headline names.
{
const G = "#ff0000", L = "#00ff00", D = "#0000ff", S = "#ffff00";   // stand-ins for green, leaf, stone and sand while a shape is being read
const box = (k, x, y, w, h, r, f) => { k.fillStyle = f; k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const frame = (k, x, y, w, h, r, f, t) => { k.strokeStyle = f; k.lineWidth = t; k.beginPath(); k.roundRect(x + t / 2, y + t / 2, w - t, h - t, r); k.stroke(); };
const star = (k, x, y, r, f) => { k.fillStyle = f; k.beginPath(); k.moveTo(x, y - r); for (let i = 1; i <= 4; i++) { const a = -Math.PI / 2 + i * Math.PI / 2; k.quadraticCurveTo(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r); } k.fill(); k.beginPath(); k.arc(x, y, r * .360, 0, TAU); k.fill(); };
const draws = {                                                      // each on a 200 x 200 board
  biz: k => { frame(k, 6, 18, 188, 164, 16, G, 14); box(k, 40, 104, 24, 52, 3, L); box(k, 76, 80, 24, 76, 3, S); box(k, 112, 92, 24, 64, 3, D); box(k, 148, 52, 24, 104, 3, L); },
  site: k => { frame(k, 4, 28, 192, 146, 16, G, 13); box(k, 6, 30, 188, 30, 12, G); box(k, 34, 78, 62, 74, 6, L); box(k, 110, 80, 62, 14, 5, D); box(k, 110, 106, 62, 14, 5, D); box(k, 110, 132, 40, 20, 6, S); },
  shop: k => { k.strokeStyle = D; k.lineWidth = 14; k.beginPath(); k.arc(100, 64, 34, Math.PI, 0); k.stroke(); k.fillStyle = G; k.beginPath(); k.moveTo(34, 64); k.lineTo(166, 64); k.lineTo(182, 192); k.lineTo(18, 192); k.fill(); k.strokeStyle = S; k.lineWidth = 15; k.lineCap = "round"; k.beginPath(); k.arc(100, 112, 32, .15, Math.PI - .15); k.stroke(); },
  app: k => { frame(k, 48, 4, 104, 192, 22, G, 14); box(k, 72, 34, 56, 44, 6, L); box(k, 72, 92, 56, 13, 5, D); box(k, 72, 116, 56, 13, 5, D); box(k, 72, 142, 56, 22, 8, S); },
  pay: k => { box(k, 4, 38, 192, 126, 18, G); box(k, 4, 62, 192, 26, 0, D); box(k, 26, 106, 42, 32, 6, S); box(k, 120, 128, 52, 14, 5, L); },
  ai: k => { star(k, 84, 112, 84, G); star(k, 160, 44, 40, L); star(k, 166, 158, 26, S); },
  iot: k => { box(k, 58, 112, 84, 78, 12, G); box(k, 78, 132, 44, 24, 4, S); k.lineCap = "round"; k.lineWidth = 14; [[26, L], [54, D], [82, L]].forEach(([r, f]) => { k.strokeStyle = f; k.beginPath(); k.arc(100, 98, r, -Math.PI * .8, -Math.PI * .2); k.stroke(); }); },
  cloud: k => { k.fillStyle = G; k.beginPath(); k.arc(58, 112, 40, 0, TAU); k.arc(104, 82, 52, 0, TAU); k.arc(150, 114, 36, 0, TAU); k.fill(); box(k, 58, 100, 92, 52, 0, G); box(k, 48, 168, 14, 26, 4, L); box(k, 93, 168, 14, 26, 4, S); box(k, 138, 168, 14, 26, 4, L); },
};
const read = (draw, n) => {                                          // turn a drawing into n places to stand
  const b = document.createElement("canvas"); b.width = b.height = 200; const k = b.getContext("2d", { willReadFrequently: true }); draw(k); const d = k.getImageData(0, 0, 200, 200).data;
  let area = 0; for (let i = 3; i < d.length; i += 4) area += d[i] > 128; let gap = Math.sqrt(area / n), out;
  do { out = []; gap *= 1.012; for (let j = 0, y = gap / 2; y < 200; y += gap * .92, j++) for (let x = (j % 2 ? gap : gap / 2); x < 200; x += gap) { const i = (Math.floor(y) * 200 + Math.floor(x)) * 4; if (d[i + 3] > 128) out.push({ x: x / 200 - .5, y: y / 200 - .5, k: d[i] > 128 ? (d[i + 1] > 128 ? "sand" : "green") : d[i + 1] > 128 ? "leaf" : "stone" }); } } while (out.length > n);   // never more places than pieces, so no holes
  return { spots: out, gap: gap / 200 };
};

let bits = [], shapes = {}, now = 0, auto = !calm, wait = 3.6, cx = 0, cy = 0, span = 0, mouse = null, count = 0;
$("shapes").innerHTML = PARTS.map(p => `<button type="button" aria-label="${esc(p.name)}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PENTA}"/></svg></button>`).join("");
const dots = [...$("shapes").children];

const form = (kick = true) => {
  const { spots, gap } = shapes[PARTS[now].id], order = spots.map((s, i) => [s, s.x + s.y * .3 + hash(i, 3) * .22]).sort((a, b) => a[1] - b[1]), free = bits.map(b => [b, (b.x - cx) / span + (b.y - cy) / span * .3 + hash(b.n, 9) * .22]).sort((a, b) => a[1] - b[1]);
  free.forEach(([b], i) => {
    const s = order[Math.floor(i * order.length / free.length)][0], twin = i && order[Math.floor((i - 1) * order.length / free.length)][0] === s;
    b.tx = s.x; b.ty = s.y; b.k = s.k; b.r = twin ? 0 : gap * .56; b.late = kick ? hash(b.n, now) * .45 : 0; b.turn = Math.floor(hash(b.n, now + 20) * 5) * TAU / 5 + hash(b.n, 6) * .5;
    if (kick) { const a = hash(b.n, now + 5) * TAU; b.vx += Math.cos(a) * span * .55; b.vy += Math.sin(a) * span * .55; }
  });
  dots.forEach((d, i) => d.setAttribute("aria-pressed", i === now));
};
const swap = i => { now = i; form(); const w = $("word"); if (calm) { w.textContent = PARTS[now].what; view.W && still(); return; } w.classList.add("out"); setTimeout(() => { w.textContent = PARTS[now].what; w.classList.remove("out"); }, 240); };
dots.forEach((d, i) => d.onclick = () => { auto = false; swap(i); });

const still = () => { bits.forEach(b => { b.x = cx + b.tx * span; b.y = cy + b.ty * span; b.s = b.r; b.a = b.turn; b.vx = b.vy = 0; }); draw(0); };
const size = () => {
  const { W, H } = view, narrow = W <= 900, old = span; span = narrow ? Math.min(W * .8, 330) : Math.min(W * .37, H * .66, 470); cx = narrow ? W / 2 : Math.min(W * .735, W / 2 + 340); cy = narrow ? H - 82 - span / 2 : H * .46;
  const n = narrow ? 230 : 360;
  if (n !== count) { count = n; for (const p of PARTS) shapes[p.id] = read(draws[p.id], n); bits = Array.from({ length: n }, (_, i) => ({ n: i, x: cx + (hash(i, 1) - .5) * W * .9, y: cy + (hash(i, 2) - .5) * H, vx: 0, vy: 0, a: hash(i, 4) * TAU, s: 0, ink: null })); form(false); bits.forEach(b => b.late = hash(b.n, 8) * .7); }
  if (calm || (old && old !== span)) still();
};
const draw = dt => {
  const { c, W, H, time } = view; c.clearRect(0, 0, W, H);
  if (dt && auto && (wait -= dt) <= 0) { wait = 3.8; swap((now + 1) % PARTS.length); }
  const groups = {};
  for (const b of bits) {
    if (dt) {
      if ((b.late -= dt) <= 0) {
        const x = cx + b.tx * span + Math.sin(time * 1.1 + b.n) * 1.3, y = cy + b.ty * span + Math.cos(time * .9 + b.n * 1.7) * 1.3; b.vx += (x - b.x) * 46 * dt; b.vy += (y - b.y) * 46 * dt; b.ink = b.k; b.s += (b.r - b.s) * Math.min(1, dt * 6); b.a += (b.turn - b.a) * Math.min(1, dt * 4);
      } else b.a += dt * 3;
      if (mouse) { const dx = b.x - mouse[0], dy = b.y - mouse[1], q = dx * dx + dy * dy, R = span * .2; if (q < R * R) { const m = Math.sqrt(q) || 1, f = (1 - m / R) * 5200 * dt; b.vx += dx / m * f; b.vy += dy / m * f; } }
      const drag = Math.exp(-dt * 7.500); b.vx *= drag; b.vy *= drag; b.x += b.vx * dt; b.y += b.vy * dt;
    }
    (groups[b.ink || b.k] ||= []).push(b);
  }
  for (const k in groups) { c.fillStyle = INK[k]; c.beginPath(); for (const b of groups[k]) if (b.s > .002) penta(c, b.x, b.y, b.s * span, b.a); c.fill(); }
};
const view = stage($("swarm"), { size: () => size(), draw: d => draw(d) });
$("top").addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const r = $("swarm").getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; });
$("top").addEventListener("pointerleave", () => mouse = null);
}
