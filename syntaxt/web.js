// The planner's picture: your business in the middle, and every part you pick connects to it.
{
let R = 0, r = 0, X = 0, Y = 0, beat = 0;
const nodes = PARTS.map((p, i) => ({ ...p, i, on: 0, want: 0, pop: 0, a: -Math.PI / 2 + i * TAU / PARTS.length })), tone = ["green", "leaf", "sand"];
const pairs = Object.keys(JOINS).map(k => { const [a, b] = k.split("+").map(id => nodes.find(n => n.id === id)); return { a, b, on: 0 }; });
const size = () => { X = view.W / 2; Y = view.H * .47; R = Math.min(view.W * .39, view.H * .37); r = R * .2; nodes.forEach(n => { n.x = X + Math.cos(n.a) * R; n.y = Y + Math.sin(n.a) * R; }); };
const dot = (x, y, s, f) => { const c = view.c; c.fillStyle = f; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); };
const draw = dt => {
  const { c, W, H, time } = view; c.clearRect(0, 0, W, H); c.lineCap = "round"; beat *= Math.exp(-dt * 3);
  for (const n of nodes) { n.want = chosen.has(n.id) ? 1 : 0; n.on = calm || !dt && !view.seen ? n.want : n.on + (n.want - n.on) * Math.min(1, dt * 7); n.pop *= Math.exp(-dt * 4); }
  for (const p of pairs) {                                           // parts that help each other are joined by a curve
    const want = p.a.want && p.b.want; p.on = calm ? +want : p.on + (want - p.on) * Math.min(1, dt * 4); if (p.on < .02) continue;
    const mx = mix((p.a.x + p.b.x) / 2, X, -.22), my = mix((p.a.y + p.b.y) / 2, Y, -.22), at = t => [0, 1].map(k => (1 - t) ** 2 * [p.a.x, p.a.y][k] + 2 * t * (1 - t) * [mx, my][k] + t * t * [p.b.x, p.b.y][k]);
    c.globalAlpha = p.on; c.strokeStyle = INK.leaf; c.lineWidth = 2; c.setLineDash([2, 7]); c.lineDashOffset = -time * 14; c.beginPath(); c.moveTo(p.a.x, p.a.y); c.quadraticCurveTo(mx, my, p.b.x, p.b.y); c.stroke(); c.setLineDash([]); const q = at((time * .35 + p.a.i * .2) % 1); dot(...q, 4, INK.green); c.globalAlpha = 1;
  }
  for (const n of nodes) {
    c.strokeStyle = INK.line; c.lineWidth = 2; c.beginPath(); c.moveTo(X, Y); c.lineTo(n.x, n.y); c.stroke();
    if (n.on > .02) { c.strokeStyle = INK.green; c.lineWidth = 4; c.beginPath(); c.moveTo(n.x, n.y); c.lineTo(mix(n.x, X, n.on), mix(n.y, Y, n.on)); c.stroke(); if (n.on > .9) for (let k = 0; k < 2; k++) { const t = (time * .5 + n.i * .17 + k * .5) % 1, u = k ? t : 1 - t; dot(mix(X, n.x, u), mix(Y, n.y, u), 5, INK.sand); } }
  }
  for (const n of nodes) {
    const s = r * (.86 + n.on * .3 + n.pop * .35), a = -Math.PI / 2 + n.on * TAU / 5 + Math.sin(time * .8 + n.i) * .05;
    c.beginPath(); penta(c, n.x, n.y, s, a); c.fillStyle = INK.band; c.fill(); c.globalAlpha = n.on; c.fillStyle = INK[tone[n.i % 3]]; c.fill(); c.globalAlpha = 1; c.strokeStyle = n.on > .5 ? INK[tone[n.i % 3]] : INK.stone; c.lineWidth = 2; c.stroke();
    if (n.pop > .03) { c.globalAlpha = n.pop; c.beginPath(); penta(c, n.x, n.y, s + (1 - n.pop) * r * 1.8, a); c.strokeStyle = INK.green; c.stroke(); c.globalAlpha = 1; }
    c.fillStyle = n.on > .5 ? INK.ink : INK.mute; c.font = `${n.on > .5 ? 700 : 500} ${Math.max(14, Math.min(17, R * .095))}px Inter, system-ui, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 7; c.lineJoin = "round"; c.strokeStyle = INK.band; for (const f of ["strokeText", "fillText"]) c[f](n.short, clamp(n.x, 34, W - 34), n.y + r * 1.18 + 13);
  }
  const big = R * .3 * (1 + beat * .14 + Math.sin(time * 1.6) * .012); c.beginPath(); penta(c, X, Y, big, -Math.PI / 2); c.fillStyle = INK.green; c.fill(); c.lineWidth = 6; c.strokeStyle = INK.band; c.stroke();
  c.fillStyle = INK.on; c.font = `700 ${Math.max(13, R * .092)}px Inter, system-ui, sans-serif`; if (R < 170) c.fillText("You", X, Y); else { c.fillText("Your", X, Y - R * .05); c.fillText("business", X, Y + R * .06); }
};
const view = stage($("web"), { size: () => size(), draw: d => draw(d) });
onPick.push((id, add) => { const n = nodes.find(n => n.id === id); if (add) n.pop = 1; beat = 1; if (calm) draw(0); });
$("web").onclick = e => { const b = $("web").getBoundingClientRect(), i = nodes.findIndex(n => Math.hypot(n.x - e.clientX + b.left, n.y - e.clientY + b.top) < r * 1.7); if (i >= 0) $("parts").children[i].click(); };
$("web").onpointermove = e => { const b = $("web").getBoundingClientRect(); $("web").style.cursor = nodes.some(n => Math.hypot(n.x - e.clientX + b.left, n.y - e.clientY + b.top) < r * 1.7) ? "pointer" : ""; };
}
