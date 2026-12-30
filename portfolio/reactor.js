// Skill reactor: a cloud of particles that takes the shape of the chosen logo.
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const box = $("reactor"), cv = $("core"), c = cv.getContext("2d"), TAU = Math.PI * 2;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), css = (k, a) => `rgba(${k.map(Math.round)},${a})`;

// A skill's mates are the ones used on the same work
const skills = SITE.skills.map((s, i) => ({ ...s, rgb: rgb(s.color), ang: i / SITE.skills.length * TAU - Math.PI / 2 }));
const shared = (a, b) => a.where.filter(w => b.where.includes(w)).length;
skills.forEach(s => s.mates = skills.filter(o => o !== s && shared(s, o)).sort((a, b) => shared(s, b) - shared(s, a)).slice(0, 6));
const RING = innerWidth <= 600 ? .44 : .405;
box.insertAdjacentHTML("beforeend", skills.map(s => `<button class="tile" aria-label="${esc(s.name)}" style="--c:${esc(s.color)};left:${50 + RING * 100 * Math.cos(s.ang)}%;top:${50 + RING * 100 * Math.sin(s.ang)}%">${ICONS[s.id] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${ICONS[s.id]}"/></svg>` : `<b>${esc(s.name[0])}</b>`}<span>${esc(s.name)}</span></button>`).join(""));
const tiles = [...box.querySelectorAll(".tile")];

// Turn a logo into points
const shape = s => {
  if (s.pts) return s.pts;
  const k = document.createElement("canvas"); k.width = k.height = 120;
  const x = k.getContext("2d", { willReadFrequently: true });
  if (ICONS[s.id]) { x.scale(5, 5); x.fill(new Path2D(ICONS[s.id]), "evenodd"); }
  else { x.font = "800 110px monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s.name[0], 60, 64); }
  const d = x.getImageData(0, 0, 120, 120).data, out = [];
  for (let i = 3; i < d.length; i += 4) if (d[i] > 128) { const n = i >> 2; out.push([(n % 120) / 60 - 1, (n / 120 | 0) / 60 - 1]); }
  return s.pts = out;
};

const COUNT = innerWidth < 700 ? 900 : 1700, SHELL = COUNT * .22 | 0;
const ps = Array.from({ length: COUNT }, (_, i) => {
  const y = Math.random() * 2 - 1, a = Math.random() * TAU, r = Math.sqrt(1 - y * y), shell = i < SHELL;
  return { sx: Math.cos(a) * r * 1.42, sy: y * 1.42, sz: Math.sin(a) * r * 1.42, shell, x: Math.cos(a) * r, y, z: Math.sin(a) * r, vx: 0, vy: 0, vz: 0, tx: 0, ty: 0, tz: 0, k: 16 + Math.random() * 34, s: Math.random() };
});

let S = 0, time = 0, on = null, col = [37, 194, 255], shock = 9, visible = false, raf = 0, last = 0, next = 0, auto = !calm;
const aim = p => { const t = shape(on), q = t[Math.random() * t.length | 0]; p.tx = q[0] * .92 + (Math.random() - .5) * .02; p.ty = q[1] * .92 + (Math.random() - .5) * .02; p.tz = (Math.random() - .5) * .22; };

const info = s => `<code>&gt; reactor.load("${esc(s.id)}")</code><h3>${esc(s.name)}</h3><p class="tag">${esc(s.tag)}</p><dl>
    <dt>Used for</dt><dd>${esc(s.use)}</dd><dt>Ecosystem</dt><dd><ul class="tags">${s.with.map(w => `<li>${esc(w)}</li>`).join("")}</ul></dd>
    ${s.where.length ? `<dt>Used in</dt><dd>${esc(s.where.join(", "))}</dd>` : ""}
    ${s.mates.length ? `<dt>Fused with</dt><dd class="fuse">${s.mates.map(m => `<button data-i="${skills.indexOf(m)}" style="--m:${esc(m.color)}">${esc(m.name)}</button>`).join("")}</dd>` : ""}</dl>`;

// Size the panel for its longest skill, so the page below never jumps
const fit = () => { const d = $("detail"); d.style.minHeight = 0; let h = 0; for (const s of skills) { d.innerHTML = info(s); h = Math.max(h, d.offsetHeight); } d.style.minHeight = h + "px"; d.innerHTML = info(on); };

const pick = (s, byHand) => {
  on = s; shock = 0; next = time + (byHand ? 14 : 5.5);
  for (const p of ps) if (!p.shell) {
    aim(p);
    const f = 3 + Math.random() * 6, l = Math.hypot(p.x, p.y, p.z) + .1, sw = 5;
    p.vx += p.x / l * f - p.y * sw; p.vy += p.y / l * f + p.x * sw; p.vz += (Math.random() - .5) * 9;
    if (calm) { p.x = p.tx; p.y = p.ty; p.z = p.tz; p.vx = p.vy = p.vz = 0; }
  }
  tiles.forEach((t, i) => { t.setAttribute("aria-pressed", skills[i] === s); t.classList.toggle("mate", s.mates.includes(skills[i])); });
  const d = $("detail"); d.style.setProperty("--c", s.color); d.setAttribute("aria-live", byHand ? "polite" : "off");
  d.innerHTML = info(s);
  if (calm && S) draw(0);
};

// Beam from a tile into the core, with energy running along it
const beam = (s, power) => {
  const m = S / 2, x0 = m + Math.cos(s.ang) * S * (RING - .05), y0 = m + Math.sin(s.ang) * S * (RING - .05), a = s.ang + .75, x1 = m + Math.cos(a) * S * .27, y1 = m + Math.sin(a) * S * .27, x2 = m + Math.cos(s.ang + .5) * S * .1, y2 = m + Math.sin(s.ang + .5) * S * .1;
  const at = t => { const u = 1 - t; return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]; };
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x1, y1, x2, y2);
  if (power > .5) { c.lineWidth = 9; c.strokeStyle = css(s.rgb, .1); c.stroke(); }
  c.lineWidth = power > .5 ? 2 : 1; c.strokeStyle = css(s.rgb, .2 + power * .4); c.stroke();
  const n = power > .5 ? 12 : 4;
  for (let i = 0; i < n; i++) { const t = (i / n + time * (power > .5 ? .55 : .3)) % 1, [x, y] = at(t); c.fillStyle = css(s.rgb, (1 - t * .6) * (.4 + power * .6)); c.beginPath(); c.arc(x, y, power > .5 ? 3 : 1.9, 0, TAU); c.fill(); }
};

const draw = dt => {
  const m = S / 2, R = S * .155, mix = 1 - Math.exp(-dt * 5);
  time += dt; shock += dt;
  col = col.map((v, i) => calm ? on.rgb[i] : v + (on.rgb[i] - v) * mix);
  c.clearRect(0, 0, S, S); c.globalCompositeOperation = "lighter";
  const beat = 1 + Math.sin(time * 2.2) * .06, g = c.createRadialGradient(m, m, 0, m, m, S * .3 * beat);
  g.addColorStop(0, css(col, .3)); g.addColorStop(.45, css(col, .09)); g.addColorStop(1, css(col, 0));
  c.fillStyle = g; c.fillRect(0, 0, S, S);

  // Track that carries the tiles, and a turning gauge inside it
  c.lineWidth = 1.5; c.strokeStyle = "rgba(166,139,255,.26)"; c.beginPath(); c.arc(m, m, S * RING, 0, TAU); c.stroke();
  c.lineWidth = 1; c.strokeStyle = css(col, .45); c.beginPath();
  for (let i = 0; i < 90; i++) { const a = i / 90 * TAU + time * .07, r = S * .305, l = i % 15 ? S * .007 : S * .018; c.moveTo(m + Math.cos(a) * r, m + Math.sin(a) * r); c.lineTo(m + Math.cos(a) * (r + l), m + Math.sin(a) * (r + l)); }
  c.stroke();

  // Containment rings, turning in 3D: the near side is brighter
  [[.268, .7, .3], [.247, -.9, 1.7], [.226, 1.15, 3.1]].forEach(([r, v, o], k) => {
    const A = time * v * .6 + o, B = time * v * .35 + o * 2, ca = Math.cos(A), sa = Math.sin(A), cb = Math.cos(B), sb = Math.sin(B);
    let px, py;
    for (let i = 0; i <= 72; i++) {
      const t = i / 72 * TAU, x = Math.cos(t), y0 = Math.sin(t), y = y0 * ca, z = y0 * sa, X = x * cb + z * sb, Z = z * cb - x * sb, f = 1 + Z * .16, nx = m + X * r * S * f, ny = m + y * r * S * f;
      if (i) { c.strokeStyle = k === 1 ? `rgba(166,139,255,${.22 + Z * .2 + .12})` : css(col, .3 + Z * .24); c.lineWidth = 1.6 + Z; c.beginPath(); c.moveTo(px, py); c.lineTo(nx, ny); c.stroke(); }
      px = nx; py = ny;
    }
  });

  on.mates.forEach(s => beam(s, .25)); beam(on, 1);

  // The cloud sways so the logo keeps facing you; the shell spins right round
  const sway = calm ? .25 : Math.sin(time * .8) * .55, dot = Math.max(1.1, S / 330);
  const cs = Math.cos(sway), ss = Math.sin(sway), cq = Math.cos(time * .5), sq = Math.sin(time * .5);
  const solid = css(col, .72), dim = [css(col, .1), css(col, .3)];
  for (const p of ps) {
    let x, y, z;
    if (p.shell) { x = p.sx * cq + p.sz * sq; z = p.sz * cq - p.sx * sq; y = p.sy; }
    else {
      p.vx += (p.tx - p.x) * p.k * dt; p.vy += (p.ty - p.y) * p.k * dt; p.vz += (p.tz - p.z) * p.k * dt;
      const f = Math.exp(-dt * 6.5); p.vx *= f; p.vy *= f; p.vz *= f;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      x = p.x * cs + p.z * ss; z = p.z * cs - p.x * ss; y = p.y + Math.sin(time * 2 + p.s * 9) * .008;
    }
    const f = 1 + z * .22, d = dot * (p.shell ? .9 : 1.15) * f * (.75 + p.s * .6);
    c.fillStyle = p.shell ? dim[z > 0 ? 1 : 0] : p.s > .9 ? "#ffffffe6" : solid;
    c.fillRect(m + x * R * f - d / 2, m + y * R * f - d / 2, d, d);
  }
  if (shock < 1.1 && !calm) { const k = shock / 1.1; c.lineWidth = 5 * (1 - k); c.strokeStyle = css(col, (1 - k) * .8); c.beginPath(); c.arc(m, m, S * (.08 + k * .4), 0, TAU); c.stroke(); }

  // Sparks round the chosen tile, one per item in its ecosystem
  const tx = m + Math.cos(on.ang) * S * RING, ty = m + Math.sin(on.ang) * S * RING;
  on.with.forEach((_, i) => { const a = time * 1.5 + i / on.with.length * TAU, r = innerWidth < 700 ? 36 : 47; c.fillStyle = css(on.rgb, .95); c.beginPath(); c.arc(tx + Math.cos(a) * r, ty + Math.sin(a) * r, 3, 0, TAU); c.fill(); });
};

const loop = t => { const dt = Math.min((t - last) / 1000, .04); last = t; if (auto && time > next) pick(skills[(skills.indexOf(on) + 1) % skills.length]); draw(dt); raf = visible ? requestAnimationFrame(loop) : 0; };
const setAuto = v => { auto = v; next = time + 3; $("auto").textContent = v ? "pause()" : "autoplay()"; };
$("auto").removeAttribute("aria-pressed");
$("auto").onclick = () => setAuto(!auto);
if (calm) $("auto").remove();
tiles.forEach((t, i) => t.onclick = () => pick(skills[i], true));
$("detail").onclick = e => { const b = e.target.closest("[data-i]"); if (b) { const i = +b.dataset.i; pick(skills[i], true); tiles[i].focus({ preventScroll: true }); } };
const pause = () => { next = Infinity; }, resume = () => { next = time + 5; };   // hold while someone reads the panel
$("detail").addEventListener("pointerenter", pause); $("detail").addEventListener("pointerleave", resume);
$("detail").addEventListener("focusin", pause); $("detail").addEventListener("focusout", resume);

pick(skills.find(s => s.id === "spring") || skills[0]);
const ro = new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); S = cv.clientWidth; cv.width = cv.height = S * d; c.setTransform(d, 0, 0, d, 0, 0); draw(0); });
ro.observe(cv);
let wide = innerWidth;
fit(); document.fonts?.ready.then(fit);
addEventListener("resize", () => { if (innerWidth !== wide) { wide = innerWidth; fit(); } });
const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !calm) raf = requestAnimationFrame(t => { last = t; loop(t); }); });
io.observe(box);
}
