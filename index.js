const projects = [
  { title: "ESOA: Hospital Billing System", cat: "Healthcare", arc: "Landero Island", status: "In use at Landero", desc: "In-house electronic statement of account system for Landero Clinic and Hospital: alternative ER billing, cashiering, SOA reports, PhilHealth case rates (ICD and RVS) and a live dashboard. Built, deployed and maintained by me.", tech: ["PHP", "MySQL", "AJAX", "jQuery", "JavaScript", "JSON"], link: "", main: "esoa1.jpg", images: ["esoa2.jpg", "esoa3.jpg", "esoa4.jpg"] },
  { title: "OPD Health Check-Up Kiosk", cat: "Healthcare", arc: "Kiosk Island", status: "Partially deployed", desc: "Bilingual (English and Filipino) self-registration kiosk for the outpatient department. Patients register themselves and get a queue number, a live queue board shows who is next, and staff manage queues, reports and backups from a role-based dashboard. Runs fully offline on the clinic's local network.", tech: ["Self-registration", "Queue board", "Staff dashboard", "Offline-ready", "Backups"], link: "", main: "opd1.jpg", images: ["opd2.jpg", "opd3.jpg", "opd4.jpg"] },
  { title: "School Election Voting System", cat: "Civic & School", arc: "Election Island", desc: "Secure student voting with candidate and results management for administrators.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/school-voting-system.git", main: "vote1.JPG", images: ["vote2.JPG", "vote3.JPG", "vote4.JPG"] },
  { title: "Grocery Store POS System", cat: "Business", arc: "Grocery Island", desc: "Point-of-sale for a grocery store: product sales, inventory tracking and transaction records.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/sari-sari.git", main: "pos1.JPG", images: ["pos2.JPG", "pos3.JPG", "pos4.JPG"] },
  { title: "Congressional Draft System", cat: "Civic & School", arc: "Legislature Island", desc: "Manages legislative drafts, tracks submissions and generates reports for congressional workflow.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/Congressional-Draft.git", main: "cong1.JPG", images: ["cong2.JPG", "cong3.JPG"] },
  { title: "Inventory Management System with POS", cat: "Business", arc: "Stockroom Island", desc: "Real-time stock tracking, sales processing and reporting dashboards.", tech: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "JSON"], link: "https://github.com/marvinboloabio/inventory-system.git", main: "inv1.JPG", images: ["inv2.JPG", "inv3.JPG"] },
  { title: "Clinic Management System", cat: "Healthcare", arc: "Clinic Island", desc: "Patient records and appointment management for clinics.", tech: ["PHP", "MySQL", "AJAX", "Bootstrap"], link: "https://github.com/marvinboloabio/Clinic_System.git", main: "clinic1.JPG", images: ["clinic2.JPG", "clinic3.JPG"] },
  { title: "MMC Engineering Company Website", cat: "Websites", arc: "Company Site Island", desc: "Corporate site with project showcase, services, team management and a contact page with Google Maps.", tech: ["HTML", "CSS", "Bootstrap", "PHP", "JavaScript"], link: "https://github.com/marvinboloabio/Engineer_Website.git", main: "eng1.JPG", images: ["eng2.JPG", "eng3.JPG", "eng4.JPG"] },
  { title: "ISP Billing Management System", cat: "Business", arc: "Billing Island", desc: "Customer accounts, invoice generation, payment tracking and reporting for internet providers.", tech: ["PHP", "MySQL", "AJAX", "Bootstrap", "jQuery"], link: "https://github.com/marvinboloabio/ISP-BILLING-SYSTEM.git", main: "isp1.jpg", images: ["isp2.JPG", "isp3.JPG", "isp4.JPG"] },
  { title: "Church Event Online Booking System", cat: "Civic & School", arc: "Booking Island", desc: "Online reservations with live availability, email confirmation and an admin panel. Cut manual workload by 80%.", tech: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "JSON"], link: "https://github.com/marvinboloabio/Our-Lady-Lourdes-Church-Event-Booking-Management-System.git", main: "lourdes1.JPG", images: ["lourdes2.JPG", "lourdes3.JPG"] },
];

const grid = document.getElementById("portfolioContainer");
const render = cat => {
  grid.innerHTML = projects.map((p, i) => ({ p, i })).filter(({ p }) => cat === "All" || p.cat === cat).map(({ p, i }) => `
  <article class="card reveal">
    <div class="shot"><img src="${p.main}" alt="${p.title} screenshot" loading="lazy"></div>
    <div class="body">
      <p class="arc">${p.arc}${p.status ? ` <span class="badge">${p.status}</span>` : ""}</p>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="chips">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="row">
        <button class="btn" data-i="${i}">Preview</button>
        ${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">${p.link.includes("github.io") ? "Live site" : "Source code"}</a>` : `<span class="btn private" title="Used internally at the hospital">Private system</span>`}
      </div>
    </div>
  </article>`).join("");
  observeReveal();
};
// Filter buttons
const cats = ["All", ...new Set(projects.map(p => p.cat))];
const filters = document.getElementById("filters");
filters.innerHTML = cats.map((c, n) => `<button type="button" class="chip${n ? "" : " on"}" aria-pressed="${n ? "false" : "true"}">${c} <small>${c === "All" ? projects.length : projects.filter(p => p.cat === c).length}</small></button>`).join("");
filters.addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  filters.querySelectorAll(".chip").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
  render(b.firstChild.textContent.trim());
});

// Scroll reveal (only hides things once JS is running, so the page still works without it)
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const io = "IntersectionObserver" in window && !reduce ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 }) : null;
function observeReveal() {
  document.querySelectorAll(".reveal:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));
}
if (io) document.documentElement.classList.add("js-reveal");
render("All");
document.querySelectorAll(".timeline>li,.stat,.pipe").forEach(el => el.classList.add("reveal"));
observeReveal();

// Stats strip: counts come from the data, years from the first job date
const yrs = Math.floor((Date.now() - new Date(2022, 10, 1)) / 31557600000);
document.getElementById("statYears").textContent = yrs + "+";
document.getElementById("statSystems").textContent = projects.length;
document.getElementById("statHealth").textContent = projects.filter(p => p.cat === "Healthcare").length;

// Back-to-top button and active nav link
const topBtn = document.getElementById("toTop");
const navLinks = [...document.querySelectorAll(".nav nav a")];
const secs = navLinks.map(a => document.querySelector(a.getAttribute("href")));
addEventListener("scroll", () => {
  topBtn.classList.toggle("on", scrollY > 700);
  let cur = -1; secs.forEach((s, n) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = n; });
  navLinks.forEach((a, n) => a.classList.toggle("active", n === cur));
}, { passive: true });
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

const dlg = document.getElementById("viewer"), vImg = document.getElementById("vImg");
let shots = [], idx = 0, title = "";
const show = () => {
  vImg.src = shots[idx];
  vImg.alt = `${title} screenshot ${idx + 1}`;
  document.getElementById("vCount").textContent = `${idx + 1} of ${shots.length}`;
};
grid.addEventListener("click", e => {
  const b = e.target.closest("button[data-i]");
  if (!b) return;
  const p = projects[b.dataset.i];
  shots = [p.main, ...p.images]; idx = 0; title = p.title;
  document.getElementById("vTitle").textContent = p.title;
  document.getElementById("vDesc").textContent = p.desc;
  show(); dlg.showModal();
});
dlg.addEventListener("click", e => {
  if (e.target === dlg || e.target.closest(".v-close")) return dlg.close();
  const n = e.target.closest(".v-nav");
  if (n) { idx = (idx + +n.dataset.dir + shots.length) % shots.length; show(); }
});
dlg.addEventListener("keydown", e => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    idx = (idx + (e.key === "ArrowRight" ? 1 : -1) + shots.length) % shots.length; show();
  }
});

// Contact form: opens the visitor's email app, no backend needed on GitHub Pages.
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
  location.href = `mailto:marvinboloabio1@gmail.com?subject=${encodeURIComponent("Portfolio inquiry from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
});

document.getElementById("year").textContent = new Date().getFullYear();

try { sessionStorage.setItem("seen", "1"); } catch (e) {}

// Easter egg: Konami code (or tap the ドン! sticker 5 times on mobile) toggles Gear 5 mode.
const toast = document.getElementById("toast");
const power = () => {
  const on = document.body.classList.toggle("super");
  toast.textContent = on ? "Gear 5 unlocked! Maximum freedom, zero bugs." : "Back to normal form. Still pretty strong.";
  toast.classList.add("on");
  clearTimeout(power.t);
  power.t = setTimeout(() => toast.classList.remove("on"), 3500);
};
const code = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let pos = 0;
addEventListener("keydown", e => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  pos = k === code[pos] ? pos + 1 : (k === code[0] ? 1 : 0);
  if (pos === code.length) { pos = 0; power(); }
});
let taps = 0;
document.querySelector(".sfx").addEventListener("click", () => { if (++taps === 5) { taps = 0; power(); } });

// Parallax: each background layer scrolls at its own speed (data-speed). Skipped for reduced motion.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const layers = [...document.querySelectorAll(".layer")];
  let queued = false;
  const move = () => {
    layers.forEach(l => l.style.transform = `translate3d(0,${-scrollY * l.dataset.speed}px,0)`);
    queued = false;
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
}
