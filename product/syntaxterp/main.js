// Colour choice, shared with the Syntaxt website.
const root = document.documentElement, theme = document.getElementById("theme");
const label = () => { const next = root.dataset.theme === "dark" ? "Light" : "Dark"; theme.textContent = next; theme.setAttribute("aria-label", next + " colours"); };
theme.onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", root.dataset.theme); } catch {} label(); };
label();

// The six steps. Each picture is a real screen from the demo.
const STEPS = [
  ["The site engineer asks", "Ishara needs 2,000 metres. The form shows 480 in stock and asks the technical questions before it can be sent.", "1-ask"],
  ["The quantity surveyor checks", "The system has already worked out the shortage: 1,520 metres to buy.", "2-stock"],
  ["Purchasing compares prices", "Three quotations sit side by side, with freight. The lowest total is marked.", "3-compare"],
  ["The managers approve", "The order goes to three people, one after another. Here it has reached the director.", "4-approve"],
  ["The store receives", "One receipt updates the stock and sends the invoice to finance.", "5-receive"],
  ["The accountant pays", "Order, receipt and invoice match, so the payment can go. The accounting entries post themselves.", "6-pay"],
];
const steps = document.getElementById("steps");
STEPS.forEach(([name, text, shot], i) => {
  const li = document.createElement("li");
  li.innerHTML = `<button type="button"><b>${name}</b><i>${text}</i></button><img src="shots/${shot}.jpg" width="1792" height="1120" alt="${name}: the screen in Syntaxt ERP" ${i ? 'loading="lazy"' : ""}>`;
  li.firstChild.onclick = () => show(i);
  steps.append(li);
});
function show(n) { [...steps.children].forEach((li, i) => { li.classList.toggle("on", i === n); li.firstChild.setAttribute("aria-pressed", i === n); }); }
show(0);
// Keep the list as tall as its picture so the next section never overlaps it.
new ResizeObserver(() => steps.style.setProperty("--shot", steps.querySelector("img").offsetHeight + "px")).observe(steps);

// Pages in the demo, and which ones each job can open (numbers count through PAGES in order).
const PAGES = [["Home", ["Overview", "Approvals", "Audit log"]], ["My space", ["My leave", "My payslips"]], ["Operations", ["Operations dashboard", "Projects"]], ["Stores", ["Items & materials", "Goods received"]], ["Purchasing", ["Requisitions", "Quotations (RFQ)", "Purchase orders", "Vendors"]], ["HR", ["Employees", "Contracts", "Leave", "Attendance", "Shifts & roster", "Org chart"]], ["Payroll", ["Payroll runs", "Statutory returns", "Payslips"]], ["Finance", ["Journals", "Trial balance", "Accounts payable"]], ["Admin", ["Users & roles"]]];
const JOBS = {
  "Site Engineer": [0, 1, 3, 4, 6, 7, 9, 11],
  "Quantity Surveyor": [0, 1, 3, 4, 5, 6, 7, 9, 10],
  "Procurement Officer": [0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 12],
  "Procurement Manager": [0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 12],
  "Head of Engineering": [0, 1, 3, 4, 5, 6, 7, 9, 10, 11, 12],
  "Director": [0, 1, 3, 4, 5, 6, 9, 10, 11, 12],
  "Store Keeper": [0, 3, 4, 7, 8, 9, 11],
  "Accountant": [0, 1, 3, 4, 8, 11, 12, 19, 20, 21, 22, 23, 24],
  "HR Officer": [0, 1, 3, 4, 13, 14, 15, 16, 17, 18, 21, 25],
  "Project Manager": [0, 3, 4, 5, 6, 7, 9, 10, 11],
  "Technician": [0, 3, 4, 7, 9],
  "Administrator": [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 25],
  "Viewer": [0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
  "System owner": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
};
const board = document.getElementById("board"), jobs = document.getElementById("jobs"), count = document.getElementById("count");
board.innerHTML = PAGES.map(([g, list]) => `<div><h3>${g}</h3><ul>${list.map(p => `<li>${p.replace("&", "&amp;")}</li>`).join("")}</ul></div>`).join("");
const items = [...board.querySelectorAll("li")];
function pick(job) {
  items.forEach((li, i) => li.classList.toggle("yes", JOBS[job].includes(i)));
  [...jobs.children].forEach(b => b.setAttribute("aria-pressed", b.textContent === job));
  const n = JOBS[job].length;
  count.textContent = `${job}: ${n === items.length ? "all" : n + " of"} ${items.length} pages`;
}
for (const job in JOBS) { const b = document.createElement("button"); b.type = "button"; b.textContent = job; b.onclick = () => pick(job); jobs.append(b); }
pick("Site Engineer");
