{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const local = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
const todo = what => local ? `<span class="todo">add ${what} in content.js</span>` : "";
const tags = list => !list.length ? "" : `<ul class="tags">${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Text
$("logo").textContent = SITE.name;
$("name").innerHTML = SITE.name.split(" ").map(esc).join("<br>");
$("intro").innerHTML = esc(SITE.intro).replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/_(.+?)_/g, "<u>$1</u>");
$("aboutText").innerHTML = SITE.about.map(p => `<p>${esc(p)}</p>`).join("");
$("cv").innerHTML = SITE.cv ? `<a href="${esc(SITE.cv)}" download>get_cv()</a>` : "";
$("social").innerHTML = [["GitHub", SITE.github], ["LinkedIn", SITE.linkedin]].filter(l => l[1]).map(([n, u]) => `<a href="${esc(u)}">${n}</a>`).join("");
$("foot").textContent = `© ${new Date().getFullYear()} ${SITE.name}`;

const work = p => `<li><div><h4>${esc(p.name)}</h4>${p.dates ? `<time>${esc(p.dates)}</time>` : ""}${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener" aria-label="Visit ${esc(p.name)}">visit site</a>` : ""}</div>
  <div><p>${esc(p.text)}</p>${tags(p.tech)}</div></li>`;
$("jobs").innerHTML = SITE.experience.map(j => `<article class="job"><div><h3>${esc(j.role)}</h3>
  <p class="at">${j.company ? `<b>${esc(j.company)}</b>` : todo("employer")}${j.dates ? `<time>${esc(j.dates)}</time>` : todo("dates")}</p><p>${esc(j.summary)}</p>${tags(j.tech)}</div>
  <div>${j.points.length ? `<dl>${j.points.map(([t, d, top]) => `<div${top ? ' class="top"' : ""}><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>` : ""}
  ${j.projects.length ? `<ul class="works" aria-label="Projects at ${esc(j.company)}">${j.projects.map(work).join("")}</ul>` : ""}</div></article>`).join("");

const rows = list => `<ul class="rows">${list.map(([a, b, c]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span>${c ? `<time>${esc(c)}</time>` : ""}</li>`).join("")}</ul>`;
$("study").innerHTML = rows(SITE.education);
$("certs").innerHTML = rows(SITE.certificates);
$("more").innerHTML = rows(SITE.moreProjects);

// Project pictures
const art = {
  pipeline: `<g fill="none" stroke="#25c2ff" stroke-width="2"><path d="M112 90h46M242 90h46" stroke-dasharray="4 5"/><path d="M34 62h72a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H60l-14 14v-14H34a8 8 0 0 1-8-8V70a8 8 0 0 1 8-8z" fill="#0f2c40"/><rect x="160" y="54" width="80" height="72" rx="10" fill="#1b1838" stroke="#a68bff"/><path d="M290 68v46c0 8 15 13 32 13s32-5 32-13V68" fill="#0f2c40"/><ellipse cx="322" cy="68" rx="32" ry="12" fill="#144563"/><path d="M290 91c0 8 15 13 32 13s32-5 32-13"/></g><path d="M42 80h50M42 94h34" stroke="#7fd9ff" stroke-width="4"/><path d="M180 78l14 12-14 12M202 104h20" fill="none" stroke="#a68bff" stroke-width="4"/>`,
  payplus: `<path d="M112 52h34M112 90h34M112 128h34M234 90h34" stroke="#25c2ff" stroke-width="2" stroke-dasharray="4 5"/><rect x="50" y="36" width="58" height="34" rx="6" fill="#144563" stroke="#25c2ff" stroke-width="2"/><path d="M50 47h58" stroke="#0a1826" stroke-width="7"/><rect x="58" y="58" width="14" height="6" rx="2" fill="#a68bff"/><g fill="#7fd9ff"><rect x="62" y="76" width="12" height="12"/><rect x="84" y="76" width="12" height="12"/><rect x="62" y="96" width="12" height="12"/><rect x="82" y="94" width="6" height="6"/><rect x="92" y="102" width="6" height="6"/></g><g fill="none" stroke="#a68bff" stroke-width="5" stroke-linecap="round"><path d="M76 122h-6a8 8 0 0 0 0 16h6M84 138h6a8 8 0 0 0 0-16h-6M74 130h12"/></g><rect x="150" y="42" width="80" height="96" rx="14" fill="#1b1838" stroke="#a68bff" stroke-width="3"/><path d="M190 66v48M166 90h48" stroke="#25c2ff" stroke-width="10" stroke-linecap="round"/><path d="M270 78l34-22 34 22z" fill="#25c2ff"/><path d="M279 84v28M296 84v28M313 84v28M330 84v28M271 118h67" stroke="#7fd9ff" stroke-width="7"/>`,
  counter: `<rect x="52" y="34" width="112" height="112" rx="12" fill="#0f2c40" stroke="#25c2ff" stroke-width="2"/><rect x="68" y="50" width="80" height="32" rx="6" fill="#0a1826"/><path d="M80 66h12M102 66h12M124 66h12" stroke="#7fd9ff" stroke-width="6" stroke-linecap="round"/><path d="M68 126h80" stroke="#24708f" stroke-width="4"/><g fill="#a68bff"><rect x="72" y="98" width="12" height="24" rx="3"/><rect x="92" y="98" width="12" height="24" rx="3"/><rect x="112" y="98" width="12" height="24" rx="3"/></g><rect x="132" y="98" width="12" height="24" rx="3" fill="#25c2ff"/><g fill="none" stroke="#25c2ff" stroke-width="4" stroke-linecap="round"><path d="M186 78a18 18 0 0 1 0 24M198 68a34 34 0 0 1 0 44M210 58a50 50 0 0 1 0 64"/></g><rect x="244" y="46" width="88" height="68" rx="8" fill="#1b1838" stroke="#a68bff" stroke-width="3"/><path d="M274 134h28M288 116v16" stroke="#a68bff" stroke-width="4" stroke-linecap="round"/><g fill="#7fd9ff"><rect x="260" y="84" width="10" height="16"/><rect x="276" y="74" width="10" height="26"/><rect x="292" y="80" width="10" height="20"/><rect x="308" y="62" width="10" height="38"/></g>`,
  erp: `<rect x="62" y="20" width="256" height="142" rx="12" fill="#0f2c40" stroke="#25c2ff" stroke-width="2"/><path d="M110 20v142" stroke="#24708f" stroke-width="2"/><g fill="#24708f"><rect x="76" y="36" width="20" height="8" rx="4"/><rect x="76" y="54" width="20" height="8" rx="4"/><rect x="76" y="72" width="20" height="8" rx="4"/></g><g fill="#0a1826"><rect x="122" y="32" width="88" height="54" rx="8"/><rect x="218" y="32" width="88" height="54" rx="8"/><rect x="122" y="94" width="88" height="56" rx="8"/><rect x="218" y="94" width="88" height="56" rx="8"/></g><g fill="#a68bff"><circle cx="152" cy="50" r="7"/><path d="M140 74a12 12 0 0 1 24 0z"/><circle cx="180" cy="50" r="7"/><path d="M168 74a12 12 0 0 1 24 0z"/></g><path d="M262 40l22 10v18l-22 10-22-10V50zM240 50l22 10 22-10M262 60v18" fill="none" stroke="#7fd9ff" stroke-width="3"/><g fill="#25c2ff"><rect x="136" y="124" width="10" height="16"/><rect x="152" y="114" width="10" height="26"/><rect x="168" y="119" width="10" height="21"/><rect x="184" y="104" width="10" height="36"/></g><path d="M232 110h60M232 122h60M232 134h36" stroke="#24708f" stroke-width="5"/><path d="M276 134h16" stroke="#a68bff" stroke-width="5"/>`,
  shield: `<g fill="#17384d"><rect x="52" y="46" width="62" height="20" rx="6"/><rect x="38" y="80" width="76" height="20" rx="6"/><rect x="60" y="114" width="54" height="20" rx="6"/></g><path d="M124 56h28M124 90h22M124 124h28" stroke="#25c2ff" stroke-width="2" stroke-dasharray="4 5"/><path d="M196 24l44 16v44c0 34-19 58-44 70-25-12-44-36-44-70V40z" fill="#0f2c40" stroke="#25c2ff" stroke-width="3"/><path d="M176 88l14 15 28-31" fill="none" stroke="#7fd9ff" stroke-width="6"/><path d="M246 90h30" stroke="#a68bff" stroke-width="2" stroke-dasharray="4 5"/><path d="M288 70h48l-5 58h-38zM282 62h60M304 62v-9h16v9" fill="#1b1838" stroke="#a68bff" stroke-width="3"/>`,
  regions: `<path d="M190 90L74 52M190 90L92 140M190 90L318 58M190 90L296 142" stroke="#25c2ff" stroke-width="2" stroke-dasharray="4 5"/><g fill="#0f2c40" stroke="#24708f" stroke-width="2"><circle cx="74" cy="52" r="18"/><circle cx="92" cy="140" r="14"/><circle cx="318" cy="58" r="20"/><circle cx="296" cy="142" r="15"/></g><g fill="#a68bff"><circle cx="74" cy="52" r="5"/><circle cx="92" cy="140" r="4"/><circle cx="318" cy="58" r="5"/><circle cx="296" cy="142" r="4"/></g><circle cx="190" cy="90" r="50" fill="#0a1826"/><path d="M154 78l36-24 36 24z" fill="#25c2ff"/><g fill="#7fd9ff"><rect x="160" y="84" width="9" height="28"/><rect x="178" y="84" width="9" height="28"/><rect x="195" y="84" width="9" height="28"/><rect x="212" y="84" width="9" height="28"/><rect x="154" y="117" width="72" height="8"/></g>`,
  gateway: `<g transform="rotate(-8 100 90)"><rect x="40" y="52" width="116" height="74" rx="10" fill="#144563" stroke="#25c2ff" stroke-width="2"/><rect x="40" y="68" width="116" height="13" fill="#0a1826"/><rect x="52" y="98" width="28" height="16" rx="4" fill="#a68bff"/><path d="M92 110h50" stroke="#7fd9ff" stroke-width="4"/></g><path d="M168 90h42M262 90h26" stroke="#25c2ff" stroke-width="2" stroke-dasharray="4 5"/><rect x="212" y="78" width="48" height="40" rx="8" fill="#1b1838" stroke="#a68bff" stroke-width="3"/><path d="M222 78V66a14 14 0 0 1 28 0v12" fill="none" stroke="#a68bff" stroke-width="4"/><circle cx="236" cy="97" r="5" fill="#a68bff"/><path d="M292 82l28-18 28 18z" fill="#25c2ff"/><path d="M299 88v24M313 88v24M327 88v24M341 88v24M292 118h56" stroke="#7fd9ff" stroke-width="6"/>`,
  bills: `<g fill="#0f2c40" stroke="#24708f" stroke-width="2"><path d="M64 40h70v104l-10-8-12 8-13-8-12 8-13-8-10 8z"/><path d="M246 40h70v104l-10-8-12 8-13-8-12 8-13-8-10 8z"/></g><path d="M150 24h80v130l-12-9-14 9-14-9-14 9-14-9-12 9z" fill="#144563" stroke="#25c2ff" stroke-width="3"/><path d="M194 40l-16 24h11l-4 18 18-26h-11z" fill="#a68bff"/><path d="M164 98h52M164 112h34" stroke="#7fd9ff" stroke-width="5"/><path d="M78 62h40M78 78h26M260 62h40M260 78h26" stroke="#24708f" stroke-width="5"/>`,
  blur: `<rect x="70" y="24" width="240" height="134" rx="12" fill="#0f2c40" stroke="#25c2ff" stroke-width="2"/><path d="M70 48h240" stroke="#25c2ff" stroke-width="2"/><g fill="#24708f"><circle cx="86" cy="36" r="4"/><circle cx="100" cy="36" r="4"/></g><g fill="#7fd9ff"><rect x="90" y="64" width="150" height="9" rx="4"/><rect x="90" y="84" width="54" height="9" rx="4"/><rect x="222" y="84" width="62" height="9" rx="4"/><rect x="90" y="106" width="112" height="9" rx="4"/><rect x="90" y="128" width="170" height="9" rx="4"/></g><rect x="152" y="79" width="62" height="19" rx="6" fill="#a68bff" opacity=".85"/><rect x="210" y="101" width="50" height="19" rx="6" fill="#a68bff" opacity=".85"/>`,
};
$("cards").innerHTML = SITE.projects.map(p => `<article class="card${p.big ? " big" : ""}"><svg viewBox="0 0 380 180" aria-hidden="true">${art[p.art] || ""}</svg><div><h3>${esc(p.name)}</h3>${p.at ? `<p class="from">${esc(p.at)}</p>` : ""}<p>${esc(p.text)}</p>${tags(p.tech)}${p.link || p.code ? `<p class="go">${p.link ? `<a class="btn main" href="${esc(p.link)}">${esc(p.linkText || "view_app()")}</a>` : ""}${p.code ? `<a class="btn" href="${esc(p.code)}">source()</a>` : ""}</p>` : ""}</div></article>`).join("");

$("reach").innerHTML = (SITE.email ? `<a class="btn main" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : todo("email"))
  + [["LinkedIn", SITE.linkedin], ["GitHub", SITE.github]].map(([n, u]) => u ? `<a class="btn" href="${esc(u)}">${n}</a>` : todo(n)).join("")
  + (SITE.location ? `<span class="btn">${esc(SITE.location)}</span>` : todo("location"));

// Menu
const setMenu = open => { $("nav").classList.toggle("open", open); $("menu").setAttribute("aria-expanded", open); };
$("menu").onclick = () => setMenu(!$("nav").classList.contains("open"));
$("nav").onclick = e => e.target.closest("a") && setMenu(false);
addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

// Rotating role
let r = 0;
$("role").textContent = SITE.roles[0];
setInterval(() => {
  if (calm.matches) return;
  $("role").style.opacity = 0;
  setTimeout(() => { $("role").textContent = SITE.roles[r = (r + 1) % SITE.roles.length]; $("role").style.opacity = 1; }, 300);
}, 2800);
}
