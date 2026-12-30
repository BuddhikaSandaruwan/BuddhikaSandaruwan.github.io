// The end of the page: pentagons fall into a pile. Tap or click to toss them.
{
let all = [], begun = false; const tone = ["green", "leaf", "stone", "sand", "leaf"];
const size = () => {
  const { W, H } = view, n = Math.round(clamp(W / 26, 18, 46)), k = clamp(W / 1200, .62, 1);
  if (all.length !== n) all = Array.from({ length: n }, (_, i) => ({ i, r: (20 + hash(i, 1) ** 2 * 44) * k, x: hash(i, 2) * W, y: -60 - hash(i, 3) * H * 1.2, vx: 0, vy: 0, a: hash(i, 4) * TAU, w: (hash(i, 5) - .5) * 3 }));
  if (calm) for (let i = 0; i < 900; i++) step(1 / 60); else all.forEach(p => p.x = clamp(p.x, p.r, W - p.r));
};
const step = dt => {
  const { W, H } = view;
  for (const p of all) { p.vy += 1150 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt; }
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
      const a = all[i], b = all[j], dx = b.x - a.x, dy = b.y - a.y, min = (a.r + b.r) * .93, q = dx * dx + dy * dy; if (q >= min * min || !q) continue;
      const d = Math.sqrt(q), nx = dx / d, ny = dy / d, ma = a.r * a.r, mb = b.r * b.r, push = (min - d) * .8, v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      a.x -= nx * push * mb / (ma + mb); a.y -= ny * push * mb / (ma + mb); b.x += nx * push * ma / (ma + mb); b.y += ny * push * ma / (ma + mb);
      if (v < 0) { const f = -(v < -90 ? 1.250 : 1) * v / (ma + mb); a.vx -= nx * f * mb; a.vy -= ny * f * mb; b.vx += nx * f * ma; b.vy += ny * f * ma; }
      const slip = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx; a.w += (slip / a.r * .5 - a.w) * .04; b.w += (slip / b.r * .5 - b.w) * .04;
    }
    for (const p of all) { const f = p.r * .86; if (p.y > H - f) { p.y = H - f; if (p.vy > 0) p.vy *= p.vy > 90 ? -.3 : 0; p.vx *= .93; p.w += (p.vx / p.r - p.w) * .3; } if (p.x < f) { p.x = f; p.vx = Math.abs(p.vx) * .4; } if (p.x > W - f) { p.x = W - f; p.vx = -Math.abs(p.vx) * .4; } }
  }
  const drag = Math.exp(-dt * .5); for (const p of all) { p.vx *= drag; p.w *= Math.exp(-dt * 1.500); if (Math.hypot(p.vx, p.vy) < 14) { p.vx *= .8; p.w *= .8; } }
};
const draw = dt => {
  const { c, W, H } = view; if (dt) { if (!begun) begun = true; step(dt / 2); step(dt / 2); } c.clearRect(0, 0, W, H);
  for (const p of all) { c.beginPath(); penta(c, p.x, p.y, p.r, p.a); c.fillStyle = INK[tone[p.i % 5]]; c.fill(); }
};
const view = stage($("pile"), { size: () => size(), draw: d => draw(d), threshold: .3 });
const toss = (x, y, power) => { for (const p of all) { const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1, R = 260; if (d < R) { const f = (1 - d / R) * power; p.vx += dx / d * f; p.vy += dy / d * f - power * .35 * (1 - d / R); p.w += (hash(p.i, x) - .5) * f * .02; } } };
$("pile").addEventListener("pointerdown", e => { const r = $("pile").getBoundingClientRect(); toss(e.clientX - r.left, e.clientY - r.top + 30, 1100); });
$("pile").addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const r = $("pile").getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; for (const p of all) if (Math.hypot(p.x - x, p.y - y) < p.r + 14) { p.vx += clamp(e.movementX * 22, -420, 420); p.vy += clamp(e.movementY * 22, -420, 420); } });
}
