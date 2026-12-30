const SHOTS = [
  // Roles (5)
  { file: "participant_dashboard.png", cat: "roles", title: "Participant Dashboard", ref: "R-007 · R-033" },
  { file: "mentor_dashboard.png", cat: "roles", title: "Mentor Dashboard", ref: "R-007 · R-015" },
  { file: "coordinator_dashboard.png", cat: "roles", title: "Spoke Coordinator Dashboard", ref: "R-017 · R-024" },
  { file: "admin_dashboard.png", cat: "roles", title: "Administrator Dashboard", ref: "R-004 · R-016" },
  { file: "cm_office_dashboard.png", cat: "roles", title: "CM Office Executive View", ref: "R-007 · R-016" },

  // Learning (9)
  { file: "courses_catalog.png", cat: "learning", title: "Course Catalogue (523 courses)", ref: "R-001 · R-032" },
  { file: "course_player.png", cat: "learning", title: "2-Column Course Player", ref: "R-013 · R-073" },
  { file: "library.png", cat: "learning", title: "Knowledge Library", ref: "R-019 · R-031" },
  { file: "library_pdf_viewer.png", cat: "learning", title: "Inline Document Viewer (pdf.js)", ref: "R-036" },
  { file: "quizzes.png", cat: "learning", title: "Quizzes & Question Banks", ref: "R-003 · R-080" },
  { file: "assignments.png", cat: "learning", title: "Assignments", ref: "R-003" },
  { file: "live_classes.png", cat: "learning", title: "Live Classes", ref: "R-014 · R-026" },
  { file: "certificates.png", cat: "learning", title: "Verified Certificates", ref: "R-016" },
  { file: "programmes.png", cat: "learning", title: "Programmes & Cohorts", ref: "R-021" },

  // Ventures, Forum & AI (8)
  { file: "milestones.png", cat: "community", title: "TRL Milestone Journey", ref: "R-022" },
  { file: "ventures.png", cat: "community", title: "Ventures Directory", ref: "R-023" },
  { file: "forum.png", cat: "community", title: "Discussion Forum (609 threads)", ref: "R-027" },
  { file: "calendar.png", cat: "community", title: "Calendar & Schedule", ref: "R-027" },
  { file: "events.png", cat: "community", title: "Events & Demo Day", ref: "R-030" },
  { file: "policies.png", cat: "community", title: "Policies & Acknowledgements", ref: "R-037" },
  { file: "surveys.png", cat: "community", title: "Surveys & NPS", ref: "R-074" },
  { file: "copilot.png", cat: "community", title: "Venture Pilot AI Copilot", ref: "Gemini 3.1" },

  // Admin, Mentor & Search (7)
  { file: "mentor_mentees.png", cat: "admin", title: "Mentor Mentees Table", ref: "R-015 · R-023" },
  { file: "mentor_applications.png", cat: "admin", title: "Applications to Review", ref: "R-021 · R-022" },
  { file: "admin_users.png", cat: "admin", title: "Admin Users & RBAC", ref: "R-008 · R-010" },
  { file: "admin_compliance.png", cat: "admin", title: "Compliance Dashboard", ref: "R-078" },
  { file: "admin_audit.png", cat: "admin", title: "Immutable Audit Trail", ref: "R-047" },
  { file: "admin_settings.png", cat: "admin", title: "Platform Settings", ref: "R-061" },
  { file: "search.png", cat: "admin", title: "Global Search (Ctrl+K)", ref: "R-033" },

  // Ops & BI (2)
  { file: "grafana_overview.png", cat: "ops", title: "Grafana Platform SLOs", ref: "R-018" },
  { file: "superset_lms.png", cat: "ops", title: "Apache Superset LMS Analytics", ref: "R-038 · R-075" },
];

const SHOT_BY_FILE = Object.fromEntries(SHOTS.map((s) => [s.file, s]));

// Requirement ID -> array of linked screenshot filenames (multi-screenshot gallery per req)
const REQ_SHOTS = {
  "R-001": ["courses_catalog.png", "course_player.png", "programmes.png"],
  "R-002": ["courses_catalog.png", "admin_users.png", "participant_dashboard.png"],
  "R-003": ["quizzes.png", "assignments.png", "course_player.png"],
  "R-004": ["admin_dashboard.png", "admin_compliance.png"],
  "R-005": ["courses_catalog.png", "participant_dashboard.png"],
  "R-006": ["superset_lms.png", "admin_dashboard.png"],
  "R-007": ["participant_dashboard.png", "mentor_dashboard.png", "coordinator_dashboard.png", "admin_dashboard.png", "cm_office_dashboard.png"],
  "R-008": ["admin_users.png", "admin_settings.png", "admin_dashboard.png"],
  "R-009": ["coordinator_dashboard.png", "cm_office_dashboard.png", "programmes.png"],
  "R-010": ["admin_users.png"],
  "R-011": ["admin_users.png", "policies.png"],
  "R-012": ["policies.png", "admin_settings.png"],
  "R-013": ["course_player.png", "courses_catalog.png"],
  "R-014": ["live_classes.png", "course_player.png"],
  "R-015": ["mentor_dashboard.png", "mentor_mentees.png", "calendar.png"],
  "R-016": ["certificates.png", "cm_office_dashboard.png", "admin_dashboard.png"],
  "R-017": ["coordinator_dashboard.png", "ventures.png"],
  "R-018": ["grafana_overview.png", "admin_dashboard.png"],
  "R-019": ["library.png", "library_pdf_viewer.png"],
  "R-020": ["admin_dashboard.png", "admin_settings.png"],
  "R-021": ["programmes.png", "mentor_applications.png"],
  "R-022": ["milestones.png", "mentor_applications.png", "ventures.png"],
  "R-023": ["ventures.png", "mentor_mentees.png", "milestones.png"],
  "R-024": ["coordinator_dashboard.png", "courses_catalog.png"],
  "R-025": ["calendar.png", "live_classes.png"],
  "R-026": ["live_classes.png", "course_player.png"],
  "R-027": ["forum.png", "calendar.png"],
  "R-028": ["admin_users.png", "admin_settings.png"],
  "R-029": ["admin_settings.png", "participant_dashboard.png"],
  "R-030": ["events.png", "calendar.png"],
  "R-031": ["library.png", "library_pdf_viewer.png"],
  "R-032": ["courses_catalog.png", "programmes.png"],
  "R-033": ["participant_dashboard.png", "search.png"],
  "R-034": ["course_player.png", "courses_catalog.png"],
  "R-035": ["participant_dashboard.png", "admin_settings.png"],
  "R-036": ["library_pdf_viewer.png", "library.png"],
  "R-037": ["policies.png", "admin_audit.png"],
  "R-038": ["superset_lms.png", "cm_office_dashboard.png", "admin_dashboard.png"],
  "R-039": ["superset_lms.png", "admin_compliance.png"],
  "R-040": ["admin_settings.png", "admin_users.png"],
  "R-041": ["grafana_overview.png"],
  "R-042": ["policies.png", "admin_audit.png"],
  "R-043": ["coordinator_dashboard.png", "admin_users.png"],
  "R-044": ["grafana_overview.png"],
  "R-045": ["admin_settings.png", "admin_users.png"],
  "R-046": ["admin_settings.png", "admin_audit.png"],
  "R-047": ["admin_audit.png"],
  "R-048": ["admin_users.png"],
  "R-049": ["library_pdf_viewer.png", "grafana_overview.png"],
  "R-052": ["admin_users.png", "admin_settings.png"],
  "R-053": ["admin_compliance.png", "certificates.png"],
  "R-054": ["participant_dashboard.png", "events.png"],
  "R-055": ["admin_settings.png", "policies.png"],
  "R-056": ["copilot.png", "course_player.png"],
  "R-057": ["course_player.png", "library.png"],
  "R-058": ["course_player.png", "library_pdf_viewer.png"],
  "R-059": ["quizzes.png", "assignments.png"],
  "R-060": ["courses_catalog.png", "admin_compliance.png"],
  "R-061": ["admin_settings.png"],
  "R-064": ["participant_dashboard.png", "superset_lms.png"],
  "R-068": ["grafana_overview.png", "course_player.png"],
  "R-069": ["search.png", "superset_lms.png", "courses_catalog.png"],
  "R-070": ["grafana_overview.png", "superset_lms.png"],
  "R-072": ["courses_catalog.png", "library.png"],
  "R-073": ["course_player.png", "search.png"],
  "R-074": ["surveys.png"],
  "R-075": ["superset_lms.png", "admin_dashboard.png"],
  "R-076": ["superset_lms.png"],
  "R-078": ["admin_compliance.png", "admin_dashboard.png"],
  "R-079": ["certificates.png", "admin_audit.png"],
  "R-080": ["quizzes.png"],
};

const galleryGrid = document.getElementById("galleryGrid");
let activeModalList = [];
let lbIndex = 0;
let modalHeading = "";

function renderGallery(cat) {
  const list = cat === "all" ? SHOTS : SHOTS.filter((s) => s.cat === cat);
  galleryGrid.innerHTML = list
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
    const open = () => openGalleryModal(list, Number(el.dataset.idx), "");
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

// Multi-screenshot Evidence Gallery Modal
const lightbox = document.getElementById("lightbox");
const lbTitle = document.getElementById("lightboxTitle");
const lbCap = document.getElementById("lightboxCap");
const lbCounter = document.getElementById("lbCounter");
const lbOpenFull = document.getElementById("lbOpenFull");
const lbImg = document.getElementById("lightboxImg");
const lbThumbs = document.getElementById("lbThumbs");

function renderModalSlide() {
  const s = activeModalList[lbIndex];
  const src = `assets/${s.file}`;
  lbImg.src = src;
  lbImg.alt = s.title;
  lbOpenFull.href = src;
  lbTitle.textContent = modalHeading || s.title;
  lbCap.textContent = modalHeading ? `${s.title} · ${s.ref}` : s.ref;
  lbCounter.textContent = activeModalList.length > 1 ? `${lbIndex + 1} / ${activeModalList.length}` : "";
  lbThumbs.style.display = activeModalList.length > 1 ? "flex" : "none";
  lbThumbs.innerHTML = activeModalList
    .map(
      (item, i) => `
    <button type="button" class="lb-thumb${i === lbIndex ? " active" : ""}" data-tidx="${i}" aria-label="View ${item.title}">
      <img src="assets/${item.file}" alt="${item.title}" />
    </button>`
    )
    .join("");
  lbThumbs.querySelectorAll(".lb-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      lbIndex = Number(btn.dataset.tidx);
      renderModalSlide();
    });
  });
}

function openGalleryModal(shotsList, startIdx, headingText) {
  activeModalList = shotsList;
  lbIndex = Math.max(0, startIdx % shotsList.length);
  modalHeading = headingText || "";
  renderModalSlide();
  lightbox.classList.add("open");
}

function closeLightbox() { lightbox.classList.remove("open"); }
document.getElementById("lbPrev").addEventListener("click", () => {
  lbIndex = (lbIndex - 1 + activeModalList.length) % activeModalList.length;
  renderModalSlide();
});
document.getElementById("lbNext").addEventListener("click", () => {
  lbIndex = (lbIndex + 1) % activeModalList.length;
  renderModalSlide();
});
document.getElementById("lbClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    lbIndex = (lbIndex - 1 + activeModalList.length) % activeModalList.length;
    renderModalSlide();
  }
  if (e.key === "ArrowRight") {
    lbIndex = (lbIndex + 1) % activeModalList.length;
    renderModalSlide();
  }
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
    .map((r) => {
      const list = (REQ_SHOTS[r.id] || []).map((f) => SHOT_BY_FILE[f]).filter(Boolean);
      const screenCell = list.length
        ? `<div class="req-thumbs">${list
            .map(
              (s, i) =>
                `<button type="button" class="req-thumb-btn" data-req="${escapeHtml(r.id)}" data-idx="${i}" title="${escapeHtml(s.title)}" aria-label="${escapeHtml(r.id)}: ${escapeHtml(s.title)}"><img src="assets/${escapeHtml(s.file)}" alt="${escapeHtml(s.title)}" loading="lazy" /></button>`
            )
            .join("")}</div>`
        : `<span class="screens-none">&mdash;</span>`;
      return `
    <tr>
      <td class="nowrap mono"><strong>${escapeHtml(r.id)}</strong></td>
      <td class="nowrap">${escapeHtml(r.phase)}</td>
      <td class="center mono">${escapeHtml(r.priority)}</td>
      <td>${escapeHtml(r.summary)}</td>
      <td class="nowrap"><span class="${statusClass(r.status)}">${escapeHtml(r.status)}</span></td>
      <td>${escapeHtml(r.evidence)}</td>
      <td class="req-screens-cell">${screenCell}</td>
    </tr>`;
    })
    .join("");

  reqBody.querySelectorAll(".req-thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.req;
      const startIdx = Number(btn.dataset.idx) || 0;
      const req = allReqs.find((x) => x.id === id);
      const list = (REQ_SHOTS[id] || []).map((f) => SHOT_BY_FILE[f]).filter(Boolean);
      if (list.length) {
        openGalleryModal(list, startIdx, `${id} — ${req ? req.summary : ""}`);
      }
    });
  });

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
  const header = ["ID", "Phase", "Priority", "Summary", "Status", "Evidence", "Screenshots"];
  const rows = filteredReqs.map((r) => [
    r.id, r.phase, r.priority, r.summary, r.status, r.evidence, (REQ_SHOTS[r.id] || []).length,
  ]);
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
