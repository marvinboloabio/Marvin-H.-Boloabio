const projects = [
  { title: "School Election Voting System", arc: "Election Island", desc: "Secure student voting with candidate and results management for administrators.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/school-voting-system.git", main: "vote1.JPG", images: ["vote2.JPG", "vote3.JPG", "vote4.JPG"] },
  { title: "Grocery Store POS System", arc: "Grocery Island", desc: "Point-of-sale for a grocery store: product sales, inventory tracking and transaction records.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/sari-sari.git", main: "pos1.JPG", images: ["pos2.JPG", "pos3.JPG", "pos4.JPG"] },
  { title: "Congressional Draft System", arc: "Legislature Island", desc: "Manages legislative drafts, tracks submissions and generates reports for congressional workflow.", tech: ["PHP", "MySQL", "Bootstrap", "AJAX", "jQuery"], link: "https://github.com/marvinboloabio/Congressional-Draft.git", main: "cong1.JPG", images: ["cong2.JPG", "cong3.JPG"] },
  { title: "Inventory Management System with POS", arc: "Stockroom Island", desc: "Real-time stock tracking, sales processing and reporting dashboards.", tech: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "JSON"], link: "https://github.com/marvinboloabio/inventory-system.git", main: "inv1.JPG", images: ["inv2.JPG", "inv3.JPG"] },
  { title: "Clinic Management System", arc: "Clinic Island", desc: "Patient records and appointment management for clinics.", tech: ["PHP", "MySQL", "AJAX", "Bootstrap"], link: "https://github.com/marvinboloabio/Clinic_System.git", main: "clinic1.JPG", images: ["clinic2.JPG", "clinic3.JPG"] },
  { title: "MMC Engineering Company Website", arc: "Company Site Island", desc: "Corporate site with project showcase, services, team management and a contact page with Google Maps.", tech: ["HTML", "CSS", "Bootstrap", "PHP", "JavaScript"], link: "https://github.com/marvinboloabio/Engineer_Website.git", main: "eng1.JPG", images: ["eng2.JPG", "eng3.JPG", "eng4.JPG"] },
  { title: "ISP Billing Management System", arc: "Billing Island", desc: "Customer accounts, invoice generation, payment tracking and reporting for internet providers.", tech: ["PHP", "MySQL", "AJAX", "Bootstrap", "jQuery"], link: "https://github.com/marvinboloabio/ISP-BILLING-SYSTEM.git", main: "isp1.jpg", images: ["isp2.JPG", "isp3.JPG", "isp4.JPG"] },
  { title: "Church Event Online Booking System", arc: "Booking Island", desc: "Online reservations with live availability, email confirmation and an admin panel. Cut manual workload by 80%.", tech: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "JSON"], link: "https://github.com/marvinboloabio/Our-Lady-Lourdes-Church-Event-Booking-Management-System.git", main: "lourdes1.JPG", images: ["lourdes2.JPG", "lourdes3.JPG"] },
  { title: "Personal Portfolio Website", arc: "Origin Island", desc: "The first version of this portfolio, built with HTML, CSS, JavaScript and Bootstrap.", tech: ["HTML", "CSS", "JavaScript", "Bootstrap"], link: "https://marvinboloabio.github.io/Virtual-Assistant-Portfolio/", main: "port1.JPG", images: ["port2.JPG", "port3.JPG"] }
];

const grid = document.getElementById("portfolioContainer");
grid.innerHTML = projects.map((p, i) => `
  <article class="card">
    <div class="shot"><img src="${p.main}" alt="${p.title} screenshot" loading="lazy"></div>
    <div class="body">
      <p class="arc">${p.arc}</p>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="chips">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="row">
        <button class="btn" data-i="${i}">Preview</button>
        <a class="btn" href="${p.link}" target="_blank" rel="noopener">${p.link.includes("github.io") ? "Live site" : "Source code"}</a>
      </div>
    </div>
  </article>`).join("");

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
