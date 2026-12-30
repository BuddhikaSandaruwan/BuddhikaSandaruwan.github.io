// The words on the page, the light/dark switch, the project planner and the five steps.
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const hash = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return v - Math.floor(v); };
const PENTA = "M12 1.500 22 8.800 18.200 20.500H5.800L2 8.800z";

// what: the headline word. short: the name in the picture. text: what the visitor reads.
const PARTS = [
  { id: "biz", name: "Business software", what: "business software", short: "Software", text: "ERP, stock, staff and accounts, shaped to how you already work." },
  { id: "site", name: "Website", what: "websites", short: "Website", text: "A fast site that explains what you do on any screen." },
  { id: "shop", name: "Online shop", what: "online shops", short: "Shop", text: "Products, orders and delivery that you can run yourself." },
  { id: "app", name: "Mobile app", what: "mobile apps", short: "App", text: "Android and iPhone apps for your customers or your staff." },
  { id: "pay", name: "Payments and banking", what: "payment systems", short: "Payments", text: "Card and QR payments, gateways and links to bank systems." },
  { id: "ai", name: "AI tools", what: "AI tools", short: "AI", text: "Assistants and automation that take over repeated work." },
  { id: "iot", name: "Connected devices", what: "connected devices", short: "Devices", text: "Machines that count, measure and report by themselves." },
  { id: "cloud", name: "Cloud and integration", what: "cloud systems", short: "Cloud", text: "Move to the cloud, and join up systems that don't talk." },
];
// What two parts do for the customer once they are joined
const JOINS = {
  "shop+pay": "Shop and payments: customers pay by card or QR as they check out.",
  "biz+shop": "Shop and software: every sale updates your stock and accounts.",
  "site+app": "Website and app: one account works in both.",
  "iot+cloud": "Devices and cloud: every reading lands on one live screen.",
  "biz+ai": "Software and AI: AI drafts the routine work, and your staff approve it.",
  "biz+pay": "Software and payments: money received is matched to its invoice.",
  "app+pay": "App and payments: people pay from their phone.",
  "app+iot": "App and devices: alerts reach your phone.",
  "site+ai": "Website and AI: visitors get an answer at any hour.",
  "site+shop": "Website and shop: one design and one login.",
  "biz+cloud": "Software and cloud: your staff can work from any place.",
  "shop+ai": "Shop and AI: customers find the right product faster.",
};
const STEPS = [
  ["Talk", "You tell us the problem. We ask questions until we understand how your business works."],
  ["Plan", "You get a written plan with the work, the cost and the dates before anything is built."],
  ["Build", "We build in small parts, and you try each one as soon as it's ready."],
  ["Launch", "We test it, move your data and show your people how to use it."],
  ["Support", "We fix problems, keep it secure and add what you need next."],
];

// Colours for the canvases, read again whenever the theme changes
let INK = {}; const onTheme = [];
const readInk = () => { const s = getComputedStyle(document.documentElement); for (const k of ["bg", "band", "card", "ink", "mute", "line", "green", "on", "leaf", "sand", "stone"]) INK[k] = s.getPropertyValue("--" + k).trim(); };
const setTheme = t => { document.documentElement.dataset.theme = t; $("theme").querySelector("span").textContent = t === "dark" ? "Light" : "Dark"; $("theme").setAttribute("aria-label", t === "dark" ? "Switch to light colours" : "Switch to dark colours"); readInk(); onTheme.forEach(f => f()); };
setTheme(document.documentElement.dataset.theme);
$("theme").onclick = () => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", t); } catch {} setTheme(t); };
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => { let s; try { s = localStorage.getItem("theme"); } catch {} if (!s) setTheme(e.matches ? "dark" : "light"); });

// Every canvas here is run the same way: sized to its box, and paused while it is off screen
const stage = (cv, { size, draw, threshold = .1 }) => {
  const c = cv.getContext("2d"), s = { c, W: 0, H: 0, time: 0, seen: false }; let raf = 0, last = 0;
  const loop = t => { const dt = Math.min((t - last) / 1000, .04); last = t; s.time += dt; draw(dt); raf = s.seen ? requestAnimationFrame(loop) : 0; };
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); s.W = cv.clientWidth; s.H = cv.clientHeight; if (!s.W || !s.H) return; cv.width = s.W * d; cv.height = s.H * d; c.setTransform(d, 0, 0, d, 0, 0); size(); draw(0); }).observe(cv);
  new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; if (s.seen && !raf && !calm) raf = requestAnimationFrame(t => { last = t; loop(t); }); }, { threshold }).observe(cv);
  onTheme.push(() => s.W && draw(0)); return s;
};
const penta = (c, x, y, r, a) => { for (let i = 0; i < 5; i++) { const t = a + i * TAU / 5; c[i ? "lineTo" : "moveTo"](x + Math.cos(t) * r, y + Math.sin(t) * r); } c.closePath(); };

// Project planner
const chosen = new Set(), onPick = [];
$("parts").innerHTML = PARTS.map(p => `<button type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="box" d="${PENTA}"/><path class="ok" d="M7.500 12.200l3.200 3.300 6-6.500"/></svg><b>${esc(p.name)}</b><span>${esc(p.text)}</span></button>`).join("");
const plan = () => `Hello Syntaxt,\n\nI'd like to talk about a project with these parts:\n${PARTS.filter(p => chosen.has(p.id)).map(p => "- " + p.name).join("\n")}\n\nAbout my business:\n`;
const mail = (subject, body) => `mailto:${SYNTAXT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const showPlan = () => {
  if (!chosen.size) { $("result").innerHTML = `<p class="sub">Your business is in the middle. Pick a part to connect it.</p>`; return; }
  const joins = Object.entries(JOINS).filter(([k]) => k.split("+").every(i => chosen.has(i))).slice(0, 2).map(([, t]) => `<li>${esc(t)}</li>`).join("");
  $("result").innerHTML = (joins ? `<ul>${joins}</ul>` : `<p>${chosen.size === 1 ? "Good start. Add another part to see how they work together." : "These parts can share one login and one set of data."}</p>`)
    + `<div class="pair">${SYNTAXT.email ? `<a class="btn" href="${esc(mail("New project", plan()))}">Email us this plan</a>` : ""}<button type="button" class="btn ${SYNTAXT.email ? "plain" : ""}" id="copy">Copy this plan</button></div>`;
  $("copy").onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(plan()); } catch { ok = false; } $("copy").textContent = ok ? "Copied" : "Couldn't copy"; };
};
[...$("parts").children].forEach((b, i) => b.onclick = () => { const id = PARTS[i].id, add = !chosen.has(id); chosen[add ? "add" : "delete"](id); b.setAttribute("aria-pressed", add); showPlan(); onPick.forEach(f => f(id, add)); });
showPlan();

// Five steps: five wedges make one pentagon
{
  const at = (i, r) => { const a = -Math.PI / 2 + i * TAU / 5; return [Math.cos(a) * r, Math.sin(a) * r].map(v => +v.toFixed(1)); };
  const fill = ["var(--leaf)", "var(--sand)", "var(--green)", "var(--stone)", "var(--logo)"], dark = [1, 0, 0, 0, 0].map((_, i) => i < 2);
  $("penta").innerHTML = `<polygon class="ghost" points="${[0, 1, 2, 3, 4].map(i => at(i, 122)).join(" ")}"/>`
    + STEPS.map((s, i) => { const m = at(i + .5, 170); return `<path class="piece" fill="${fill[i]}" style="transform:translate(${m[0]}px,${m[1]}px) rotate(70deg)" d="M0 0L${at(i, 120)}L${at(i + 1, 120)}z"/>`; }).join("")
    + STEPS.map((s, i) => { const m = at(i + .5, 64); return `<text x="${m[0]}" y="${m[1]}" fill="${dark[i] ? "#14302a" : i === 3 ? "#fff" : "var(--on)"}">${i + 1}</text>`; }).join("");
  $("stages").innerHTML = STEPS.map(([a, b]) => `<li><button type="button"><b>${a}</b>${esc(b)}</button></li>`).join("");
  const rows = [...document.querySelectorAll("#stages button")], pieces = [...document.querySelectorAll("#penta .piece")], nums = [...document.querySelectorAll("#penta text")]; let timer = 0;
  const show = n => { rows.forEach((r, i) => { r.classList.toggle("in", i <= n); r.setAttribute("aria-pressed", i === n); }); pieces.forEach((p, i) => { p.classList.toggle("in", i <= n); p.classList.toggle("now", i === n); }); nums.forEach((t, i) => t.classList.toggle("in", i <= n)); };
  const pick = n => { clearInterval(timer); show(n); };
  rows.forEach((r, i) => r.onclick = () => pick(i)); pieces.forEach((p, i) => p.onclick = () => pick(i));
  show(calm ? 4 : -1);
  if (!calm) { const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); let n = 0; show(0); timer = setInterval(() => { show(++n); if (n === 4) clearInterval(timer); }, 1300); }, { threshold: .45 }); o.observe($("penta")); }
}

// Contact details come from settings.js
{
  const links = [[SYNTAXT.email, mail("New project", "Hello Syntaxt,\n\n"), SYNTAXT.email], [SYNTAXT.phone, "tel:" + SYNTAXT.phone.replace(/[^+\d]/g, ""), SYNTAXT.phone], [SYNTAXT.whatsapp, "https://wa.me/" + SYNTAXT.whatsapp, "WhatsApp"], [SYNTAXT.linkedin, SYNTAXT.linkedin, "LinkedIn"], [SYNTAXT.facebook, SYNTAXT.facebook, "Facebook"]].filter(l => l[0]);
  const local = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  $("reach").innerHTML = links.map(([, u, t], i) => `<a class="btn ${i ? "plain" : ""}" href="${esc(u)}">${esc(t)}</a>`).join("") || (local ? `<span class="todo">Only you see this: add your email and phone in settings.js.</span>` : `<p class="soon">Our contact details are coming soon.</p>`);
  $("foot").textContent = `© ${new Date().getFullYear()} Syntaxt`;
}
