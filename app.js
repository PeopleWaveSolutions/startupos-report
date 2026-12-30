const SHOTS = [
  { file: "01_participant_dashboard.png", cat: "roles", title: "Participant Dashboard", ref: "R-007 · R-033" },
  { file: "16_mentor_dashboard.png", cat: "roles", title: "Mentor Dashboard", ref: "R-007 · R-015" },
  { file: "17_coordinator_dashboard.png", cat: "roles", title: "Spoke Coordinator Dashboard", ref: "R-017 · R-024" },
  { file: "18_admin_dashboard.png", cat: "roles", title: "Administrator Dashboard", ref: "R-004 · R-016" },
  { file: "19_cm_office_dashboard.png", cat: "roles", title: "CM Office Executive View", ref: "R-007 · R-016" },

  { file: "03_course_player.png", cat: "learning", title: "2-Column Course Player (Live MP4)", ref: "R-013" },
  { file: "02_courses_catalog.png", cat: "learning", title: "Course Catalogue (523 courses)", ref: "R-001 · R-032" },
  { file: "04_knowledge_library.png", cat: "learning", title: "Knowledge Library", ref: "R-019 · R-031" },
  { file: "05_library_pdf_viewer.png", cat: "learning", title: "Inline Document Viewer (pdf.js)", ref: "R-036" },
  { file: "06_quizzes.png", cat: "learning", title: "Quizzes & Question Banks", ref: "R-003 · R-080" },
  { file: "07_trl_milestones.png", cat: "learning", title: "TRL Milestone Journey", ref: "R-022" },
  { file: "14_certificates.png", cat: "learning", title: "Verified Certificates", ref: "R-016" },

  { file: "08_ventures.png", cat: "community", title: "Ventures Directory", ref: "R-023" },
  { file: "09_forum.png", cat: "community", title: "Discussion Forum (609 threads)", ref: "R-027" },
  { file: "10_events.png", cat: "community", title: "Events & Demo Day", ref: "R-030" },
  { file: "11_policies.png", cat: "community", title: "Policies & Acknowledgements", ref: "R-037" },
  { file: "12_surveys.png", cat: "community", title: "Surveys & NPS", ref: "R-074" },
  { file: "13_ai_copilot.png", cat: "community", title: "Venture Pilot AI Copilot", ref: "Gemini 3.1" },
  { file: "15_search_results.png", cat: "community", title: "Global Search (Ctrl+K)", ref: "R-033" },

  { file: "20_grafana_overview.png", cat: "ops", title: "Grafana Platform SLOs", ref: "R-018" },
  { file: "21_superset_lms.png", cat: "ops", title: "Apache Superset LMS Analytics", ref: "R-038 · R-075" },
];

const galleryGrid = document.getElementById("galleryGrid");
let visibleShots = SHOTS.slice();
let lbIndex = 0;

function renderGallery(cat) {
  visibleShots = cat === "all" ? SHOTS : SHOTS.filter((s) => s.cat === cat);
  galleryGrid.innerHTML = visibleShots
    .map(
      (s, i) => `
    <figure class="plate" data-idx="${i}" tabindex="0" role="button" aria-label="Open ${s.title}">
      <div class="plate-img">
        <img src="assets/${s.file}" alt="${s.title}" loading="lazy" />
      </div>
      <figcaption><span>${s.title}</span><span class="ref">${s.ref}</span></figcaption>
    </figure>`
    )
    .join("");
  galleryGrid.querySelectorAll("figure.plate").forEach((el) => {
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

document.querySelectorAll("#gallery .tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#gallery .tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.cat);
  });
});

// Hero frame opens course player directly in lightbox
const heroFrame = document.getElementById("heroFrame");
const openHero = () => {
  const idx = visibleShots.findIndex((s) => s.file === "03_course_player.png");
  if (idx >= 0) openLightbox(idx);
  else {
    visibleShots = SHOTS.slice();
    openLightbox(SHOTS.findIndex((s) => s.file === "03_course_player.png"));
  }
};
heroFrame.addEventListener("click", openHero);
heroFrame.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openHero();
  }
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
  lbCap.textContent = `${s.title}  ·  ${s.ref}`;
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
let statusFilter = "";
const reqBody = document.getElementById("reqBody");
const reqCount = document.getElementById("reqCount");
const reqSearch = document.getElementById("reqSearch");
const phaseFilter = document.getElementById("phaseFilter");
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
  const pri = priFilter.value;

  filteredReqs = allReqs.filter((r) => {
    if (phase && r.phase !== phase) return false;
    if (statusFilter && !r.status.startsWith(statusFilter)) return false;
    if (pri && r.priority !== pri) return false;
    if (q && !(r.id + " " + r.summary + " " + r.evidence + " " + r.status).toLowerCase().includes(q)) return false;
    return true;
  });

  reqBody.innerHTML = filteredReqs
    .map(
      (r) => `
    <tr>
      <td class="nowrap mono"><strong>${escapeHtml(r.id)}</strong></td>
      <td class="nowrap">${escapeHtml(r.phase)}</td>
      <td class="center mono">${escapeHtml(r.priority)}</td>
      <td>${escapeHtml(r.summary)}</td>
      <td class="nowrap"><span class="${statusClass(r.status)}">${escapeHtml(r.status)}</span></td>
      <td>${escapeHtml(r.evidence)}</td>
    </tr>`
    )
    .join("");
  reqCount.textContent = `${filteredReqs.length} / ${allReqs.length}`;
}

document.querySelectorAll("#requirements .tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#requirements .tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    statusFilter = btn.dataset.status;
    renderReqs();
  });
});

[reqSearch, phaseFilter, priFilter].forEach((el) => {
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

// Active top nav link on scroll
const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    });
  },
  { rootMargin: "-25% 0px -65% 0px" }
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
