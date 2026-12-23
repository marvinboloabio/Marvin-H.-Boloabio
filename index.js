const projects = [
  { title: "ESOA: Hospital Billing System", cat: "Healthcare", arc: "Landero Island", status: "In use at Landero", desc: "In-house electronic statement of account system for Landero Clinic and Hospital: alternative ER billing, cashiering, SOA reports, PhilHealth case rates (ICD and RVS) and a live dashboard. Built, deployed and maintained by me.", tech: ["PHP", "MySQL", "AJAX", "jQuery", "JavaScript", "JSON"], link: "", main: "esoa1.jpg", images: ["esoa2.jpg", "esoa3.jpg", "esoa4.jpg"] },
  { title: "OPD Health Check-Up Kiosk", cat: "Healthcare", arc: "Kiosk Island", status: "Partially deployed", desc: "Bilingual (English and Filipino) self-registration kiosk for the outpatient department. Patients register themselves and get a queue number, a live queue board shows who is next, and staff manage queues, reports and backups from a role-based dashboard. Runs fully offline on the clinic's local network.", tech: ["Self-registration", "Queue board", "Staff dashboard", "Offline-ready", "Backups"], link: "", main: "opd1.jpg", images: ["opd2.jpg", "opd3.jpg", "opd4.jpg"] },
  { title: "Warehouse Monitoring System", cat: "Business", arc: "Warehouse Island", desc: "Web system for monitoring warehouse stock: item records, deliveries, withdrawals and trucking services, with a dashboard of monthly deliveries and withdrawals, running stock balances, and Excel, PDF and CSV exports.", tech: ["Dashboard & charts", "Deliveries", "Withdrawals", "Stock reports", "Excel / PDF / CSV"], link: "", main: "wm1.jpg", images: ["wm2.jpg", "wm3.jpg", "wm4.jpg"] },
  { title: "School Website", cat: "Websites", arc: "Academy Island", desc: "Responsive static website for a school, with a hero section, career path highlights, an about section with photo gallery, an opening schedule with contact details, and a newsletter sign-up.", tech: ["HTML", "CSS", "JavaScript", "Static site", "Responsive design"], link: "", site: "https://marvinboloabio.github.io/School-Static/", main: "school1.jpg", images: ["school2.jpg", "school3.jpg", "school4.jpg"] },
  { title: "Payroll System with Biometrics", cat: "Healthcare", arc: "Payroll Island", status: "Pending", desc: "Payroll system for Landero Clinic and Hospital that pulls attendance straight from the biometric device: employee records, daily attendance and raw punches, then payroll periods with overtime, night differential, holiday pay, SSS, PhilHealth, Pag-IBIG and tax, and printable payslips.", tech: ["PHP", "Biometrics", "Attendance", "Payroll periods", "Payslips"], link: "", main: "pay1.jpg", images: ["pay2.jpg", "pay3.jpg", "pay4.jpg", "pay5.jpg"] },
  { title: "Disease Surveillance System", cat: "Healthcare", arc: "Surveillance Island", status: "Pending", desc: "Disease surveillance system for Landero Clinic and Hospital: dengue and SARI linelists with case entry forms, a lab logbook, referrals, CSV import and export, and a weekly notifiable disease report (WNDR) that pulls live case counts and exports to Excel.", tech: ["Case linelists", "Referrals", "WNDR report", "CSV import / export", "User roles"], link: "", main: "ds1.jpg", images: ["ds2.jpg", "ds3.jpg", "ds4.jpg", "ds5.jpg"] },
  { title: "AI Vulnerability Scanner", cat: "Security", arc: "Fortress Island", status: "Pending", desc: "Web vulnerability scanner that runs SQL injection, XSS, directory and Python-based scans against a target URL, shows live progress, keeps a scan history with findings, and charts a report summary by severity. Tested on practice labs such as DVWA and WebGoat.", tech: ["Python", "SQL injection scan", "XSS scan", "Directory scan", "Reports"], link: "", main: "vs1.jpg", images: ["vs2.jpg", "vs3.jpg"] },
  { title: "Light Diamond Inventory System with Barcode Generator", cat: "Business", arc: "Hardware Island", desc: "Windows desktop inventory system for a hardware and construction supply store: a live dashboard with stock value, low-stock and expiry alerts, a product catalogue, a stock-in and stock-out ledger with an audit trail, Code 128 barcode label printing, and printable or CSV reports. Role-based sign-in with salted password hashing.", tech: ["C#", ".NET Framework", "Windows Forms", "SQL Server Express", "T-SQL", "ADO.NET", "Code 128 barcodes"], link: "", main: "ldims9.jpg", images: ["ldims1.jpg", "ldims2.jpg", "ldims3.jpg", "ldims4.jpg", "ldims5.jpg", "ldims6.jpg", "ldims7.jpg", "ldims8.jpg"] },
  { title: "Lake Holon Tourism Booking System with GCash Payment", cat: "Business", arc: "Lake Island", desc: "Online booking system for Lake Holon: visitors browse packages, check a live availability calendar, book with a guest list and get a reference number, then pay through GCash by scanning the QR code and uploading the receipt. An admin panel shows daily, monthly and yearly bookings and guests, with reservations, payment validation, complete and declined bookings, announcements and visitor feedback.", tech: ["PHP", "MySQL", "Bootstrap", "JavaScript", "GCash payment"], link: "", main: "holon1.jpg", images: ["holon2.jpg", "holon3.jpg", "holon4.jpg", "holon5.jpg", "holon6.jpg", "holon7.jpg", "holon8.jpg", "holon9.jpg", "holon10.jpg", "holon11.jpg"] },
  { title: "TalentHub AI Hiring System", cat: "Business", arc: "Talent Island", status: "Demo", desc: "Hiring platform with a dashboard of the recruiting pipeline, job openings, a candidate list with assessment and AI scores, and CSV export. Candidates take a timed 15-question assessment and a chat-based AI screening interview, and each session is saved to interview logs with a score, recommendation and printable report. The interview runs on a scripted demo mode, or on an OpenAI-compatible API when a key is set.", tech: ["Next.js", "React", "TypeScript", "Laravel", "PHP", "Laravel Sanctum", "SQLite", "PHPUnit", "OpenAI-compatible API", "REST API"], link: "", main: "talenthub1.jpg", images: ["talenthub2.jpg", "talenthub3.jpg", "talenthub4.jpg", "talenthub5.jpg", "talenthub6.jpg"] },
  { title: "BCCMS Barangay Certificate & Records Management System", cat: "Civic & School", arc: "Barangay Island", desc: "Barangay hall system for Barangay Carpenter Hill. Residents request certificates, complaints, summons, cedula and permits online and track their status, while staff review, approve and release them from queues. It also keeps a household and resident register by purok, manages forms and fees, records payments and the weekly garbage fee at a cashier, posts announcements and shows analytics, with separate accounts for staff, Purok leaders and residents.", tech: ["PHP", "PDO", "MySQL", "HTML", "CSS", "JavaScript", "Chart.js"], link: "", main: "bccms1.jpg", images: ["bccms2.jpg", "bccms3.jpg", "bccms4.jpg", "bccms5.jpg", "bccms6.jpg", "bccms7.jpg", "bccms8.jpg", "bccms9.jpg", "bccms10.jpg", "bccms11.jpg", "bccms12.jpg"] },
  { title: "Web DTR (Daily Time Record) System", cat: "Business", arc: "Time Island", desc: "Web-based daily time record for employees. Staff register and log in, time in and out with a live clock, and review a searchable attendance log. A monthly time-sheet counts days present, complete days and total hours, with CSV export and print, and a personal task list tracks status and due dates. Passwords are BCrypt-hashed and access is role-based through Spring Security.", tech: ["Java", "Spring MVC", "Spring Security", "Hibernate", "MySQL", "JSP", "Bootstrap", "jQuery", "DataTables"], link: "", main: "dtr1.jpg", images: ["dtr2.jpg", "dtr3.jpg", "dtr4.jpg", "dtr5.jpg", "dtr6.jpg"] },
  { title: "Landero IT Portal: Asset Management, Help Desk and Chat", cat: "Healthcare", arc: "IT Department Island", desc: "Offline web portal for the hospital IT department, running on the hospital LAN with no internet. IT Asset Management tracks computers, printers and network devices with auto asset tags, barcode labels, warranty and repair history and reports. An in-house Help Desk lets staff report problems with priority response targets, assigned technicians, private notes and a 1 to 5 star rating once resolved. Employee Chat has private messages, department channels, groups and file sharing. Access is role-based for administrators, IT staff and staff, with CSRF protection, account lockout and an activity log.", tech: ["PHP", "PDO", "MySQL", "HTML", "CSS", "JavaScript", "jQuery", "AJAX", "Bootstrap", "DataTables", "Chart.js"], link: "", main: "itportal1.jpg", images: ["itportal2.jpg", "itportal3.jpg", "itportal4.jpg", "itportal5.jpg", "itportal6.jpg", "itportal7.jpg", "itportal8.jpg", "itportal9.jpg"] },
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
const navLinks = [...document.querySelectorAll('.nav nav a[href^="#"]')];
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
  const tt = document.getElementById("toast");
  tt.textContent = "Puru puru puru... Den Den Mushi is connecting your call!";
  tt.classList.add("on");
  setTimeout(() => { tt.classList.remove("on"); location.href = `mailto:marvinboloabio1@gmail.com?subject=${encodeURIComponent("Portfolio inquiry from " + f.get("name"))}&body=${encodeURIComponent(body)}`; }, 1600);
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

// Lost Zoro: as you scroll down, his cutout slides in over the page, says a lost line, then walks off.
// Appears at 5 scroll points (alternating sides), queued so none are skipped. Never blocks clicks. Needs memes/zoro-run.png.
(() => {
  const box = document.getElementById("lost"); if (!box) return;
  const say = document.getElementById("lostSay");
  const lines = [
    "I'm not lost! The road keeps moving!",
    "Which way is Contact...?",
    "I swear this section was on the left.",
    "Don't follow me. I know where I'm going.",
    "...Where the hell am I?"
  ];
  let n = 0, hideT, busy = false, queued = 0, next = 0;
  const marks = [.12, .32, .52, .72, .9];   // scroll progress points: 5 appearances, so at least 4 always happen
  const show = () => {
    busy = true;
    say.textContent = lines[n % lines.length];
    box.classList.toggle("flip", n % 2 === 1);
    n++;
    requestAnimationFrame(() => box.classList.add("show"));
    clearTimeout(hideT);
    hideT = setTimeout(() => {
      box.classList.remove("show");
      setTimeout(() => { busy = false; if (queued > 0) { queued--; show(); } }, 800);
    }, 3800);
  };
  const check = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (max <= 0) return;
    const p = scrollY / max;
    while (next < marks.length && p >= marks[next]) { next++; busy ? queued++ : show(); }
  };
  addEventListener("scroll", check, { passive: true });
  window.summonZoro = () => { if (!busy) show(); };
})();

// Mobile menu: the nav links collapse into a dropdown on small screens
(() => {
  const nav = document.getElementById("siteNav"), btn = document.querySelector(".nav-toggle");
  if (!nav || !btn) return;
  const icon = btn.firstElementChild;
  const set = open => {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    icon.innerHTML = open ? "&#10005;" : "&#9776;";
  };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  document.addEventListener("click", e => { if (!e.target.closest(".nav")) set(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  addEventListener("resize", () => { if (innerWidth > 900) set(false); });
})();


// ---------- One Piece easter eggs ----------
(() => {
  const say = (txt, ms = 3500) => {
    toast.textContent = txt; toast.classList.add("on");
    clearTimeout(power.t); power.t = setTimeout(() => toast.classList.remove("on"), ms);
  };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) Devil Fruits: every skill chip is a fruit. Click one to open its encyclopedia card.
  const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
  const fruits = {
    "PHP": { fruit: "Gomu Gomu no PHP", type: "Paramecia", logo: "php/php-original.svg", emoji: "\u{1F418}", match: ["PHP"],
      what: "The server-side language behind almost everything I build. It stretches to fit any workflow: billing, payroll, kiosks, bookings.",
      where: "My main weapon. Every system on the map below runs on it.", weak: "A missing semicolon." },
    "MySQL": { fruit: "Mori Mori no MySQL", type: "Logia", logo: "mysql/mysql-original.svg", emoji: "\u{1F5C4}", match: ["MySQL", "MySQL / MariaDB"],
      what: "The database that remembers every patient bill, stock count and booking, and forgets nothing.",
      where: "Stores the data of my PHP systems. I also ran SQL checks in MySQL Workbench as a QA tester at Eulap.", weak: "A forgotten WHERE clause." },
    "AJAX": { fruit: "Suke Suke no AJAX", type: "Paramecia", logo: null, emoji: "\u26A1", match: ["AJAX"],
      what: "Updates part of a page without reloading it, so the screen changes without anyone seeing it happen.",
      where: "Live searches, instant totals and form saves, like in the ESOA billing subsystem.", weak: "A slow network." },
    "JavaScript": { fruit: "Pika Pika no JavaScript", type: "Logia", logo: "javascript/javascript-original.svg", emoji: "\u{1F4A1}", match: ["JavaScript"],
      what: "Runs in the browser at the speed of light and makes pages react to every click.",
      where: "Front-end behavior in my systems and websites, including this portfolio's loader and easter eggs.", weak: "undefined is not a function." },
    "Bootstrap": { fruit: "Kage Kage no Bootstrap", type: "Paramecia", logo: "bootstrap/bootstrap-original.svg", emoji: "\u{1F4D0}", match: ["Bootstrap"],
      what: "Ready-made layout pieces that make a screen fit a phone, a tablet or a hospital desktop.",
      where: "Front-ends of my PHP systems. At Eulap I built project UIs with Bootstrap 4.", weak: "Div soup." },
    "jQuery": { fruit: "Mero Mero no jQuery", type: "Paramecia", logo: "jquery/jquery-original.svg", emoji: "\u2728", match: ["jQuery"],
      what: "Old, but still charming. Shorter code for clicking, finding and updating things on a page.",
      where: "Paired with AJAX in the ESOA billing subsystem and several other PHP systems.", weak: "Being called outdated." },
    "JSON": { fruit: "Bara Bara no JSON", type: "Paramecia", logo: null, emoji: "{ }", match: ["JSON"],
      what: "Splits data into small pieces so the browser and the server can pass it back and forth, then puts it together again.",
      where: "The data format between my AJAX calls and my PHP back-ends.", weak: "A trailing comma." },
    "Java": { fruit: "Zou Zou no Java", type: "Zoan", logo: "java/java-original.svg", emoji: "\u2615", match: [],
      what: "A heavy, powerful, strongly typed language that never forgets its types.",
      where: "Part of my toolkit for desktop and enterprise-style apps. No island in this portfolio uses it yet.", weak: "Boilerplate." },
    "C#": { fruit: "Hie Hie no C#", type: "Logia", logo: "csharp/csharp-original.svg", emoji: "\u{1F9CA}", match: ["C#"],
      what: "Cool, precise and strongly typed. Built for Windows desktop apps.",
      where: "I used it for the Cure Alls Pharmacy Kiosk and the Light Diamond inventory system (Windows Forms and ADO.NET).", weak: "Null references." },
    "MSSQL": { fruit: "Yomi Yomi no MSSQL", type: "Paramecia", logo: "microsoftsqlserver/microsoftsqlserver-plain.svg", emoji: "\u{1F480}", match: ["SQL Server Express"],
      what: "Microsoft's database engine, built to come back from the dead after a crash.",
      where: "Runs the stock ledger of the Light Diamond inventory system, on SQL Server Express with T-SQL and ADO.NET.", weak: "Licensing fees." },
    "SQLite": { fruit: "Chop Chop no SQLite", type: "Paramecia", logo: "sqlite/sqlite-original.svg", emoji: "\u{1FAB6}", match: ["SQLite"],
      what: "A tiny database in a single file. Small, light, and it goes anywhere.",
      where: "In my toolkit for small, offline-friendly apps, and the database behind TalentHub.", weak: "Many writers at once." },
    "HTML": { fruit: "Doru Doru no HTML", type: "Paramecia", logo: "html5/html5-original.svg", emoji: "\u{1F9F1}", match: ["HTML"],
      what: "Wax that hardens into structure. Every page starts as headings, forms and links before it looks like anything.",
      where: "The skeleton of my websites: the school, hotel and company sites, and this portfolio.", weak: "Unclosed tags." },
    "CSS": { fruit: "Nui Nui no CSS", type: "Paramecia", logo: "css3/css3-original.svg", emoji: "\u{1F3A8}", match: ["CSS"],
      what: "Stitches style onto plain markup: colors, spacing, layout and animation.",
      where: "Styles my websites and this portfolio, from the loader to the cards.", weak: "Specificity wars." },
    "Python": { fruit: "Hebi Hebi no Python", type: "Zoan", logo: "python/python-original.svg", emoji: "\u{1F40D}", match: ["Python"],
      what: "A snake that slides into any task with short, readable code.",
      where: "Powers the Python-based scans in my AI Vulnerability Scanner.", weak: "Indentation errors." },
    "Laravel": { fruit: "Mera Mera no Laravel", type: "Logia", logo: "laravel/laravel-original.svg", emoji: "\u{1F525}", match: ["Laravel", "Laravel Sanctum"],
      what: "A PHP framework that burns through the boilerplate: routing, models and tests come ready-made.",
      where: "The back-end of TalentHub, with Laravel Sanctum for authentication.", weak: "Too much magic." },
    "Next.js": { fruit: "Goro Goro no Next.js", type: "Logia", logo: "nextjs/nextjs-original.svg", emoji: "\u26A1", match: ["Next.js"],
      what: "A React framework that strikes fast: pages that load quickly with routing built in.",
      where: "The front-end framework of TalentHub.", weak: "Build errors." },
    "React": { fruit: "Bane Bane no React", type: "Paramecia", logo: "react/react-original.svg", emoji: "\u269B\uFE0F", match: ["React"],
      what: "Builds screens from small components that spring back whenever the data changes.",
      where: "Drives the TalentHub interface, inside Next.js.", weak: "Too many re-renders." },
    "TypeScript": { fruit: "Ori Ori no TypeScript", type: "Paramecia", logo: "typescript/typescript-original.svg", emoji: "\u26D3\uFE0F", match: ["TypeScript"],
      what: "Shackles on JavaScript. Every value has a type, so mistakes get caught before they run.",
      where: "Used with React and Next.js in TalentHub.", weak: "Type errors at 5 PM." },
    ".NET Framework": { fruit: "Kilo Kilo no .NET", type: "Paramecia", logo: "dotnetcore/dotnetcore-original.svg", emoji: "\u2696\uFE0F", match: [".NET Framework"],
      what: "The heavy Microsoft platform under my C# desktop apps.",
      where: "Runs the Cure Alls Pharmacy Kiosk and the Light Diamond inventory system.", weak: "Windows only." },
    "Windows Forms": { fruit: "Doa Doa no Windows Forms", type: "Paramecia", logo: null, emoji: "\u{1FA9F}", match: ["Windows Forms"],
      what: "Opens a door to a desktop window: buttons, grids and dialogs dragged onto a form.",
      where: "The interface of the Cure Alls Pharmacy Kiosk and the Light Diamond inventory system.", weak: "Pixel-perfect scaling." },
    "T-SQL": { fruit: "Ope Ope no T-SQL", type: "Paramecia", logo: null, emoji: "\u{1FA7A}", match: ["T-SQL"],
      what: "Operates on data inside SQL Server: queries, joins and stored logic.",
      where: "The queries behind the stock ledger of the Light Diamond inventory system.", weak: "Missing indexes." },
    "REST API": { fruit: "Ito Ito no REST API", type: "Paramecia", logo: null, emoji: "\u{1F578}\uFE0F", match: ["REST API"],
      what: "Strings that connect a front-end to a back-end through clean endpoints.",
      where: "Links the TalentHub front-end to its Laravel back-end.", weak: "A 500 response." },
    "ADO.NET": { fruit: "Mato Mato no ADO.NET", type: "Paramecia", logo: null, emoji: "\u{1F3AF}", match: ["ADO.NET"],
      what: "Locks onto a database and pulls data into a C# app.",
      where: "The data layer of the Cure Alls Pharmacy Kiosk and the Light Diamond inventory system.", weak: "Unclosed connections." },
    "QA testing": { fruit: "Mira Mira no QA", type: "Haki", logo: null, emoji: "\u{1F50D}", match: [],
      what: "Sees the bug before it ships, by testing every path a user might take.",
      where: "QA Tester at Eulap Software Solutions: tested two large-scale software projects and ran SQL checks through the Linux terminal and MySQL Workbench.", weak: "\"It works on my machine.\"" },
    "SRS documentation": { fruit: "Log Pose of Requirements", type: "Haki", logo: null, emoji: "\u{1F4DC}", match: [],
      what: "A Software Requirements Specification points the whole crew to the same destination before anyone builds.",
      where: "I prepared SRS documents for assigned projects at Eulap Software Solutions.", weak: "Requirements that keep changing." },
    "Figma": { fruit: "Hana Hana no Figma", type: "Paramecia", logo: "figma/figma-original.svg", emoji: "\u{1F3A8}", match: [],
      what: "Sketches screens before any code is written, so everyone can see the ship before it sails.",
      where: "At Eulap I designed project UIs and front-ends using Google Sheets, Figma, HTML, CSS, JavaScript and Bootstrap 4.", weak: "\"Make the logo bigger.\"" },
    "Networking": { fruit: "Den Den Mushi", type: "Haki", logo: null, emoji: "\u{1F40C}", match: [],
      what: "Keeps every device on the line, from the router to the last printer.",
      where: "At Landero Clinic and Hospital I configure and maintain routers and access points and fix network and internet issues.", weak: "A loose cable." },
    "System admin": { fruit: "Haki of the Admin", type: "Haki", logo: null, emoji: "\u{1F6E1}", match: [],
      what: "Keeps the whole ship running: users, machines, servers and backups.",
      where: "I manage the hospital's core HIMS and assist users with their transaction issues at Landero Clinic and Hospital.", weak: "Friday deployments." },
    "Hardware and software troubleshooting": { fruit: "Franky's Workshop", type: "Haki", logo: null, emoji: "\u{1F527}", match: [],
      what: "If it's broken, I'll rebuild it. Hardware and software, SUUUPER style.",
      where: "Upgraded RAM and SSDs, moved machines from Windows 7 to Windows 10/11, and restored the hospital's eClaims server. Also did branch IT at Avon.", weak: "Dust and Windows 7." }
  };
  const fd = document.getElementById("fruitDlg");
  const openFruit = key => {
    const f = fruits[key]; if (!f) return;
    document.getElementById("fName").textContent = f.fruit;
    document.getElementById("fType").textContent = f.type + " type";
    document.getElementById("fTool").textContent = "Tool: " + key;
    document.getElementById("fWhat").textContent = f.what;
    document.getElementById("fWeak").textContent = f.weak;
    const logo = document.getElementById("fLogo"); logo.textContent = "";
    const fallback = () => { logo.textContent = f.emoji; logo.classList.add("emoji"); };
    logo.classList.remove("emoji");
    if (f.logo) {
      const im = new Image(); im.alt = key + " logo"; im.width = 72; im.height = 72;
      im.onerror = fallback; im.src = DI + f.logo; logo.appendChild(im);
    } else fallback();
    const used = projects.filter(p => p.tech.some(t => f.match.includes(t)));
    document.getElementById("fWhere").textContent = f.where + (used.length ? " Seen on " + used.length + " island" + (used.length > 1 ? "s" : "") + ":" : "");
    const ul = document.getElementById("fIslands"); ul.textContent = "";
    used.forEach(p => { const li = document.createElement("li"); li.textContent = p.title; ul.appendChild(li); });
    fd.showModal();
  };
  fd.addEventListener("click", e => { if (e.target === fd || e.target.closest(".f-close")) fd.close(); });
  document.querySelectorAll(".chips span").forEach(c => {
    const key = c.textContent.trim(); if (!fruits[key]) return;
    c.title = "Devil Fruit: " + fruits[key].fruit + " (click to open)";
    c.tabIndex = 0; c.setAttribute("role", "button"); c.style.cursor = "pointer";
    c.addEventListener("click", () => openFruit(key));
    c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFruit(key); } });
  });

  // 2) Bounty poster: click it and the World Government raises the bounty.
  const poster = document.querySelector(".hero-panel"), bounty = document.querySelector(".w-bounty");
  if (poster && bounty) {
    let val = 1000000000, hits = 0;
    poster.addEventListener("click", e => {
      if (e.target.closest(".sfx")) return;
      hits++; val += 100000000;
      bounty.lastChild.textContent = " " + val.toLocaleString("en-US") + "-";
      say(val >= 3000000000 ? "Yonko-level bounty! Hire me before the Marines do." : "The World Government raised your bounty!");
    });
  }

  // 3) Straw hat rain
  const hatRain = () => {
    if (reduceMotion) return;
    for (let i = 0; i < 28; i++) {
      const s = document.createElement("span");
      s.className = "hat-fall"; s.textContent = "\u{1F452}";
      s.style.left = Math.random() * 100 + "vw";
      s.style.fontSize = 22 + Math.random() * 26 + "px";
      s.style.animationDuration = 2.6 + Math.random() * 2.4 + "s";
      s.style.animationDelay = Math.random() * 1.2 + "s";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 7000);
    }
  };
  // click the name in the nav 5 times
  let b = 0;
  document.querySelector(".brand")?.addEventListener("click", () => {
    if (++b === 5) { b = 0; hatRain(); say("You found the One Piece! ...it was a straw hat all along."); }
  });

  // 4) Type a secret word anywhere (not inside the form)
  const words = {
    onepiece: () => { hatRain(); say("The One Piece is real! Hire me and find it."); },
    luffy: () => say("I'm gonna be the King of the Programmers!"),
    zoro: () => { window.summonZoro && window.summonZoro(); say("Don't ask Zoro for directions."); },
    sanji: () => say("Cooking up some fresh PHP. Hold the bugs, please."),
    nami: () => { say("Nami's navigation: straight to Contact!"); document.getElementById("contact")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); },
    usopp: () => say("I once fixed 1,000 bugs in one night! ...Okay, maybe 10."),
    chopper: () => say("I'm a doctor of IT! Hospital systems are my specialty."),
    robin: () => say("Hana Hana no... Documentation. SRS blooming everywhere."),
    franky: () => say("SUUUPER! Another PC rebuilt with a new SSD!"),
    brook: () => say("Yohoho! I'd tell a skull joke, but my uptime is skeleton-free."),
    jinbe: () => say("Fish-Man Karate? No, this is full-stack karate."),
    gomu: () => {
      if (reduceMotion) return say("Gomu Gomu no... stretch!");
      document.body.classList.add("gomu"); say("Gomu Gomu no... STRETCH!");
      setTimeout(() => document.body.classList.remove("gomu"), 1800);
    }
  };
  const max = Math.max(...Object.keys(words).map(w => w.length));
  let typed = "";
  addEventListener("keydown", e => {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-max);
    for (const w in words) if (typed.endsWith(w)) { typed = ""; words[w](); break; }
  });

  // 5) A message for anyone who opens the browser console
  console.log("%c\u{1F3F4}\u200D\u2620\uFE0F Ahoy, fellow dev!", "font:900 20px sans-serif;color:#e63946");
  console.log("%cYou're looking under the hood. Want a PHP/MySQL nakama on your crew?\nmarvinboloabio1@gmail.com\nSecret words to type on the page: onepiece, luffy, zoro, sanji, nami, usopp, chopper, robin, franky, brook, jinbe, gomu.", "color:#f4b400;font:14px monospace");
})();


// Hint: tell visitors the skill chips are clickable easter eggs
(() => {
  const sheet = document.querySelector("#about .sheet");
  const chips = [...document.querySelectorAll("#about .chips span[role=button]")];
  if (!sheet || !chips.length) return;
  const hint = document.createElement("p");
  hint.className = "chip-hint";
  hint.innerHTML = "<span aria-hidden=\"true\">\u{1F34E}</span> Psst! Click any skill to eat its <b>Devil Fruit</b> and see where I used it.";
  sheet.after(hint);
  let clicked = false;
  chips.forEach(c => c.addEventListener("click", () => { clicked = true; hint.classList.add("done"); }));
  const io = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return; io.disconnect();
    setTimeout(() => {
      if (clicked) return;
      const t = document.getElementById("toast");
      t.textContent = "Easter egg found! Click my skill chips to eat a Devil Fruit.";
      t.classList.add("on"); clearTimeout(t.h); t.h = setTimeout(() => t.classList.remove("on"), 5000);
    }, 900);
  }, { threshold: .4 });
  io.observe(document.getElementById("about"));
})();
