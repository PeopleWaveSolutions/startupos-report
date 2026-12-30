const SHOTS = [
  { file: "01_participant_dashboard.png", cat: "roles", title: "Participant Dashboard", desc: "Docked dark left sidebar, Ctrl+K global search, + Quick actions, and single-row 6-KPI strip (R-007, R-033)." },
  { file: "09_mentor_dashboard.png", cat: "roles", title: "Mentor Dashboard", desc: "Role-specific quick actions, upcoming live classes, mentees, and ratings (R-007, R-015)." },
  { file: "10_coordinator_dashboard.png", cat: "roles", title: "Spoke Coordinator Dashboard", desc: "Regional hub oversight with clickable venture health rows (R-017, R-024)." },
  { file: "11_admin_dashboard.png", cat: "roles", title: "Administrator Dashboard", desc: "7-column KPI strip, platform oversight, and admin quick actions (R-004, R-007, R-016)." },
  { file: "12_cm_office_dashboard.png", cat: "roles", title: "CM Office Dashboard", desc: "Statewide executive oversight across Hub and 5 Spokes (R-007, R-016)." },
  { file: "02_courses_catalog.png", cat: "learning", title: "Course Catalogue", desc: "523 published courses in a responsive paginated CSS Grid (24 per page) with recommendations grid (R-001, R-032)." },
  { file: "03_course_player.png", cat: "learning", title: "2-Column Course Player", desc: "16:9 constrained video stage, progress bar, certificate checklist, and sticky syllabus rail (R-013)." },
  { file: "04_knowledge_library.png", cat: "learning", title: "Knowledge Library", desc: "24 published PDF/document assets served inline via pdf.js (R-019, R-031, R-036)." },
  { file: "05_quizzes.png", cat: "learning", title: "Quizzes & Assessments", desc: "512 published assessments with question banks and randomisation (R-003, R-059, R-080)." },
  { file: "06_trl_milestones.png", cat: "learning", title: "TRL Milestone Journey", desc: "2-column venture health and TRL stage progression layout (R-022)." },
  { file: "07_ai_copilot.png", cat: "learning", title: "Venture Pilot AI Copilot", desc: "Powered by Gemini 3.1 Flash Lite (2.3 s average response latency)." },
  { file: "08_certificates.png", cat: "learning", title: "Certificates", desc: "Verified credentials earned across courses and cohorts (R-016)." },
  { file: "13_grafana_overview.png", cat: "ops", title: "Grafana — Platform Overview & SLOs", desc: "Prometheus + postgres-exporter health across microservices and DB layer (R-018)." },
  { file: "14_superset_lms.png", cat: "ops", title: "Apache Superset — LMS Analytics", desc: "Live BI connected to 5 Postgres DBs showing 2× preset simulation vs baseline (R-038, R-075, R-076)." },
];

const galleryGrid = document.getElementById("galleryGrid");
let visibleShots = SHOTS.slice();
let lbIndex = 0;

function renderGallery(cat) {
  visibleShots = cat === "all" ? SHOTS : SHOTS.filter((s) => s.cat === cat);
  galleryGrid.innerHTML = visibleShots
    .map(
      (s, i) => `
    <figure class="shot" data-idx="${i}" tabindex="0" role="button" aria-label="Enlarge ${s.title}">
      <img src="assets/${s.file}" alt="${s.title}" loading="lazy" />
      <figcaption><strong>${s.title}</strong> &mdash; ${s.desc}</figcaption>
    </figure>`
    )
    .join("");
  galleryGrid.querySelectorAll("figure.shot").forEach((el) => {
    const open = () => openLightbox(Number(el.dataset.idx));
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.cat);
  });
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const lbCap = document.getElementById("lightboxCap");

function openLightbox(idx) {
  lbIndex = (idx + visibleShots.length) % visibleShots.length;
  const s = visibleShots[lbIndex];
  lbImg.src = `assets/${s.file}`;
  lbImg.alt = s.title;
  lbCap.textContent = `${s.title} — ${s.desc}`;
  lightbox.classList.add("open");
}
function closeLightbox() { lightbox.classList.remove("open"); }
document.getElementById("lbPrev").addEventListener("click", () => openLightbox(lbIndex - 1));
document.getElementById("lbNext").addEventListener("click", () => openLightbox(lbIndex + 1));
document.getElementById("lbClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
  if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
});

// Requirements table
let allReqs = [];
let filteredReqs = [];
const reqBody = document.getElementById("reqBody");
const reqCount = document.getElementById("reqCount");
const reqSearch = document.getElementById("reqSearch");
const phaseFilter = document.getElementById("phaseFilter");
const statusFilter = document.getElementById("statusFilter");
const priFilter = document.getElementById("priFilter");

function statusClass(st) {
  if (st === "Live") return "st-live";
  if (st.startsWith("Partial")) return "st-partial";
  return "st-planned";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderReqs() {
  const q = reqSearch.value.trim().toLowerCase();
  const phase = phaseFilter.value;
  const st = statusFilter.value;
  const pri = priFilter.value;

  filteredReqs = allReqs.filter((r) => {
    if (phase && r.phase !== phase) return false;
    if (st && !r.status.startsWith(st)) return false;
    if (pri && r.priority !== pri) return false;
    if (q && !(r.id + " " + r.summary + " " + r.evidence + " " + r.status).toLowerCase().includes(q)) return false;
    return true;
  });

  reqBody.innerHTML = filteredReqs
    .map(
      (r) => `
    <tr>
      <td class="nowrap"><strong>${escapeHtml(r.id)}</strong></td>
      <td class="nowrap">${escapeHtml(r.phase)}</td>
      <td class="center">${escapeHtml(r.priority)}</td>
      <td>${escapeHtml(r.summary)}</td>
      <td class="nowrap"><span class="${statusClass(r.status)}">${escapeHtml(r.status)}</span></td>
      <td>${escapeHtml(r.evidence)}</td>
    </tr>`
    )
    .join("");
  reqCount.textContent = `Showing ${filteredReqs.length} of ${allReqs.length} requirements`;
}

[reqSearch, phaseFilter, statusFilter, priFilter].forEach((el) => {
  el.addEventListener("input", renderReqs);
  el.addEventListener("change", renderReqs);
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const header = ["ID", "Phase", "Priority", "Summary", "Status", "Evidence"];
  const rows = filteredReqs.map((r) => [r.id, r.phase, r.priority, r.summary, r.status, r.evidence]);
  const csv = [header, ...rows]
    .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "rtih-startupos-requirements.csv";
  a.click();
});

// Active sidebar link on scroll + mobile toggle
const sidebar = document.getElementById("sidebar");
document.getElementById("mobileNavBtn").addEventListener("click", () => sidebar.classList.toggle("open"));
sidebar.querySelectorAll("nav a").forEach((a) => {
  a.addEventListener("click", () => sidebar.classList.remove("open"));
});

const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(sidebar.querySelectorAll("nav a"));
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    });
  },
  { rootMargin: "-20% 0px -70% 0px" }
);
sections.forEach((s) => io.observe(s));

// Init
renderGallery("all");
fetch("data.json")
  .then((r) => r.json())
  .then((data) => {
    allReqs = data;
    renderReqs();
  });
