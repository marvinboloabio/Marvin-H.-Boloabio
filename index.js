const projects = [
  { title: "ESOA: Hospital Billing System", cat: "Healthcare", arc: "Landero Island", status: "In use at Landero", desc: "In-house electronic statement of account system for Landero Clinic and Hospital: alternative ER billing, cashiering, SOA reports, PhilHealth case rates (ICD and RVS) and a live dashboard. Built, deployed and maintained by me.", tech: ["PHP", "MySQL", "AJAX", "jQuery", "JavaScript", "JSON"], link: "", main: "esoa1.jpg", images: ["esoa2.jpg", "esoa3.jpg", "esoa4.jpg"] },
  { title: "OPD Health Check-Up Kiosk", cat: "Healthcare", arc: "Kiosk Island", status: "Partially deployed", desc: "Bilingual (English and Filipino) self-registration kiosk for the outpatient department. Patients register themselves and get a queue number, a live queue board shows who is next, and staff manage queues, reports and backups from a role-based dashboard. Runs fully offline on the clinic's local network.", tech: ["Self-registration", "Queue board", "Staff dashboard", "Offline-ready", "Backups"], link: "", main: "opd1.jpg", images: ["opd2.jpg", "opd3.jpg", "opd4.jpg"] },
  { title: "Warehouse Monitoring System", cat: "Business", arc: "Warehouse Island", desc: "Web system for monitoring warehouse stock: item records, deliveries, withdrawals and trucking services, with a dashboard of monthly deliveries and withdrawals, running stock balances, and Excel, PDF and CSV exports.", tech: ["Dashboard & charts", "Deliveries", "Withdrawals", "Stock reports", "Excel / PDF / CSV"], link: "", main: "wm1.jpg", images: ["wm2.jpg", "wm3.jpg", "wm4.jpg"] },
  { title: "School Website", cat: "Websites", arc: "Academy Island", desc: "Responsive static website for a school, with a hero section, career path highlights, an about section with photo gallery, an opening schedule with contact details, and a newsletter sign-up.", tech: ["HTML", "CSS", "JavaScript", "Static site", "Responsive design"], link: "", site: "https://marvinboloabio.github.io/School-Static/", main: "school1.jpg", images: ["school2.jpg", "school3.jpg", "school4.jpg"] },
  { title: "Payroll System with Biometrics", cat: "Healthcare", arc: "Payroll Island", status: "Pending", desc: "Payroll system for Landero Clinic and Hospital that pulls attendance straight from the biometric device: employee records, daily attendance and raw punches, then payroll periods with overtime, night differential, holiday pay, SSS, PhilHealth, Pag-IBIG and tax, and printable payslips.", tech: ["PHP", "Biometrics", "Attendance", "Payroll periods", "Payslips"], link: "", main: "pay1.jpg", images: ["pay2.jpg", "pay3.jpg", "pay4.jpg", "pay5.jpg"] },
  { title: "Disease Surveillance System", cat: "Healthcare", arc: "Surveillance Island", status: "Pending", desc: "Disease surveillance system for Landero Clinic and Hospital: dengue and SARI linelists with case entry forms, a lab logbook, referrals, CSV import and export, and a weekly notifiable disease report (WNDR) that pulls live case counts and exports to Excel.", tech: ["Case linelists", "Referrals", "WNDR report", "CSV import / export", "User roles"], link: "", main: "ds1.jpg", images: ["ds2.jpg", "ds3.jpg", "ds4.jpg", "ds5.jpg"] },
  { title: "AI Vulnerability Scanner", cat: "Security", arc: "Fortress Island", status: "Pending", desc: "Web vulnerability scanner that runs SQL injection, XSS, directory and Python-based scans against a target URL, shows live progress, keeps a scan history with findings, and charts a report summary by severity. Tested on practice labs such as DVWA and WebGoat.", tech: ["Python", "SQL injection scan", "XSS scan", "Directory scan", "Reports"], link: "", main: "vs1.jpg", images: ["vs2.jpg", "vs3.jpg"] },
  { title: "Cure Alls Pharmacy Kiosk", cat: "Healthcare", arc: "Pharmacy Island", desc: "Touchscreen self-service kiosk for a pharmacy: customers pick their symptoms, see suggested medicines with instructions and price, build a cart, pay with cash and get a printed receipt. A staff side handles stock management, stock monitoring, sales and accounts.", tech: ["C#", ".NET Framework", "Windows Forms", "MySQL / MariaDB", "ADO.NET", "MetroFramework", "Bunifu UI"], link: "", main: "cure1.jpg", images: ["cure2.jpg", "cure3.jpg", "cure4.jpg", "cure5.jpg", "cure6.jpg", "cure7.jpg"] },
  { title: "Avon Walk-In Clients System", cat: "Business", arc: "Walk-In Island", desc: "Walk-in client logging for a branch: a form that records each client's payment type, sales leader and referrer, an instant printable walk-in pass, and date-range reports that can be printed or downloaded as CSV.", tech: ["PHP", "Walk-in form", "Printable pass", "Date-range reports", "CSV export"], link: "", main: "avon1.jpg", images: ["avon2.jpg", "avon3.jpg", "avon4.jpg"] },
  { title: "Loan Profile System", cat: "Business", arc: "Lending Island", desc: "Borrower profile page for a lending business: current loans with credit limits and balances, deferred credits, payment arrangement notes, valid IDs and signature specimen, with credit limit editing, payments and printable ATM history.", tech: ["Borrower profiles", "Loan accounts", "Credit limits", "ATM history", "Bootstrap"], link: "", main: "loan1.jpg", images: ["loan2.jpg", "loan3.jpg"] },
  { title: "Woods Hotel Website", cat: "Websites", arc: "Hotel Island", desc: "Responsive hotel website with a booking bar for dates and guests, rooms and suites, amenities, a dining and bar menu, guest reviews and a call to action for direct bookings.", tech: ["HTML", "CSS", "JavaScript", "Booking form", "Responsive design"], link: "", site: "https://marvinboloabio.github.io/Hotel_finished/Hotel/", main: "hotel1.jpg", images: ["hotel2.jpg", "hotel3.jpg", "hotel4.jpg", "hotel5.jpg", "hotel6.jpg"] },
  { title: "School Election Voting System", cat: "Civic & School", arc: "Election Island", desc: "Secure student voting with candidate and results management for administrators.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/school-voting-system.git", main: "vote1.JPG", images: ["vote2.JPG", "vote3.JPG", "vote4.JPG"] },
  { title: "Grocery Store POS System", cat: "Business", arc: "Grocery Island", desc: "Point-of-sale for a grocery store: product sales, inventory tracking and transaction records.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/sari-sari.git", main: "pos1.JPG", images: ["pos2.JPG", "pos3.JPG", "pos4.JPG"] },
  { title: "Congressional Draft System", cat: "Civic & School", arc: "Legislature Island", desc: "Manages legislative drafts, tracks submissions and generates reports for congressional workflow.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/Congressional-Draft.git", main: "cong1.JPG", images: ["cong2.JPG", "cong3.JPG"] },
  { title: "Inventory Management System with POS", cat: "Business", arc: "Stockroom Island", desc: "Real-time stock tracking, sales processing and reporting dashboards.", tech: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "JSON"], link: "https://github.com/marvinboloabio/inventory-system.git", main: "inv1.JPG", images: ["inv2.JPG", "inv3.JPG"] },
  { title: "Clinic Management System", cat: "Healthcare", arc: "Clinic Island", desc: "Patient records and appointment management for clinics.", tech: ["PHP", "MySQL", "AJAX", "Bootstrap"], link: "", main: "clinic1.JPG", images: ["clinic2.JPG", "clinic3.JPG"] },
  { title: "MMC Engineering Company Website", cat: "Websites", arc: "Company Site Island", desc: "Corporate site with project showcase, services, team management and a contact page with Google Maps.", tech: ["HTML", "CSS", "Bootstrap", "PHP", "JavaScript"], link: "https://github.com/marvinboloabio/Engineer_Website.git", main: "eng1.JPG", images: ["eng2.JPG", "eng3.JPG", "eng4.JPG"] },
  { title: "ISP Billing Management System", cat: "Business", arc: "Billing Island", desc: "Customer accounts, invoice generation, payment tracking and reporting for internet providers.", tech: ["PHP", "MySQL", "AJAX", "Bootstrap", "jQuery"], link: "", main: "isp1.jpg", images: ["isp2.JPG", "isp3.JPG", "isp4.JPG"] },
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
        ${"site" in p ? `<a class="btn" data-site href="${p.site || "#"}" target="_blank" rel="noopener">Visit site</a>` : p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">Source code</a>` : `<span class="btn private" title="Private system, source code not public">Private system</span>`}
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

// Stats strip: counts come from the data, years is set by hand
document.getElementById("statYears").textContent = "3+";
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
  const a = e.target.closest("a[data-site]");
  if (a && a.getAttribute("href") === "#") {
    e.preventDefault();
    const t = document.getElementById("toast");
    t.textContent = "This site is not published yet. Link coming soon!";
    t.classList.add("on"); clearTimeout(t.h); t.h = setTimeout(() => t.classList.remove("on"), 3000);
    return;
  }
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

// Wallpapers: slides crossfade as you scroll through the page, top to bottom.
// Put your pictures in bg/ named wall1.jpg, wall2.jpg, wall3.jpg ... up to wall12.jpg.
// They are used in number order and missing files are skipped.
(() => {
  const box = document.getElementById("wallpaper");
  const slides = [];
  let cur = -1;
  function show() {
    if (!slides.length) return;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const i = Math.min(slides.length - 1, Math.floor(Math.min(1, scrollY / max) * slides.length));
    if (i === cur) return;
    cur = i; slides.forEach((s, n) => s.classList.toggle("on", n === i));
  }
  const srcs = Array.from({ length: 12 }, (_, n) => `bg/wall${n + 1}.jpg`);
  Promise.all(srcs.map(src => new Promise(res => {
    const im = new Image(); im.onload = () => res(src); im.onerror = () => res(null); im.src = src;
  }))).then(found => {
    found.filter(Boolean).forEach(src => {
      const d = document.createElement("div");
      d.className = "slide"; d.style.backgroundImage = `url(${src})`;
      box.appendChild(d); slides.push(d);
    });
    cur = -1; show();
  });
  addEventListener("scroll", show, { passive: true });
  addEventListener("resize", show);
})();

// Grand Line voyage bar: the ship sails from the first page to Laugh Tale as you scroll
(() => {
  const boat = document.querySelector("#voyage .boat");
  const bar = document.querySelector("#voyage .fill");
  const upd = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const p = Math.min(1, scrollY / max);
    boat.style.left = `calc(${p * 100}% - ${p * 34}px)`;
    bar.style.width = `${p * 100}%`;
  };
  addEventListener("scroll", upd, { passive: true });
  addEventListener("resize", upd);
  upd();
})();

// Bounty-style count-up for the stats strip
(() => {
  const els = [...document.querySelectorAll(".stat b")];
  const targets = els.map(e => ({ e, text: e.textContent, n: parseInt(e.textContent, 10), plus: e.textContent.includes("+") }));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const strip = document.querySelector(".stats");
  const io2 = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return; io2.disconnect();
    const t0 = performance.now();
    const tick = t => {
      const k = Math.min(1, (t - t0) / 1400), ease = 1 - Math.pow(1 - k, 3);
      targets.forEach(x => { x.e.textContent = Math.round(x.n * ease) + (x.plus ? "+" : ""); });
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: .5 });
  io2.observe(strip);
})();

// Lost Zoro: a small round picture wanders around the screen and gets the directions wrong.
// It only shows up if memes/zoro-lost.jpg exists. Click him to be sent to the wrong section.
(() => {
  const box = document.getElementById("lost"); if (!box) return;
  const img = box.querySelector("img"), say = document.getElementById("lostSay");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lines = ["Psst... click me. I know the secret way.", "Hey! Click me, I found the shortcut to Contact!", "Don't tell the others, but click me for a surprise.", "I'm lost, please click me and I'll lead the way!", "Click me. I swear I know where I'm going this time."];
  const wrong = ["#pipeline", "#about", "#story", "#works", "#contact"];
  let t;
  const speak = txt => { say.textContent = txt; box.classList.add("say"); clearTimeout(t); t = setTimeout(() => box.classList.remove("say"), 4500); };
  const wander = () => {
    const x = 2 + Math.random() * 82, y = 12 + Math.random() * 70;
    box.style.left = x + "vw"; box.style.top = y + "vh"; box.style.bottom = "auto";
    box.classList.toggle("right", x > 55);
  };
  img.addEventListener("load", () => {
    box.hidden = false;
    if (reduce) return;
    setTimeout(() => { wander(); setInterval(wander, 9000); }, 4000);
    setTimeout(() => speak(lines[0]), 1500);
    setInterval(() => speak(lines[Math.floor(Math.random() * lines.length)]), 6000);
  });
  img.addEventListener("error", () => box.remove());
  img.src = img.getAttribute("src");
  // Easter egg: ROLL_AT clicks on Zoro and he leads you to a rick roll. Set to 1 to roll everyone on the first click.
  const ROLL_AT = 1;
  let clicks = 0;
  const rollDlg = document.getElementById("roll"), rollFrame = document.getElementById("rollFrame");
  rollDlg.addEventListener("close", () => { rollFrame.src = "about:blank"; });
  rollDlg.addEventListener("click", e => { if (e.target === rollDlg || e.target.closest(".v-close")) rollDlg.close(); });
  box.addEventListener("click", () => {
    if (++clicks >= ROLL_AT) {
      clicks = 0;
      rollFrame.src = "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0";
      rollDlg.showModal();
      return;
    }
    const target = wrong[Math.floor(Math.random() * wrong.length)];
    speak("Found it! ...wait, this isn't Contact.");
    document.querySelector(target)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });
})();
