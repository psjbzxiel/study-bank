const grid = document.getElementById("resourceGrid");
const empty = document.getElementById("emptyState");
const count = document.getElementById("resourceCount");
const search = document.getElementById("searchInput");
const grade = document.getElementById("gradeFilter");
const tabs = document.getElementById("subjectTabs");
let activeSubject = "all";

const icons = {
  "Matematika":"∑","Bahasa Indonesia":"文","Bahasa Inggris":"A","Fisika":"⚛",
  "Kimia":"⚗","Biologi":"❋","Lainnya":"▤"
};

function render() {
  const q = search.value.trim().toLowerCase();
  const selectedGrade = grade.value;
  const filtered = (window.resources || []).filter(item => {
    const haystack = `${item.title} ${item.subject} ${item.description} ${item.type}`.toLowerCase();
    return (activeSubject === "all" || item.subject === activeSubject) &&
      (selectedGrade === "all" || item.grade === selectedGrade) &&
      haystack.includes(q);
  });
  grid.innerHTML = filtered.map(item => `
    <article class="resource-card">
      <div class="card-top">
        <span class="subject-icon">${icons[item.subject] || "▤"}</span>
        <span class="grade-pill">Kelas ${escapeHTML(item.grade || "—")}</span>
      </div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description || "Materi belajar SMANSIX.")}</p>
      <div class="card-bottom">
        <span class="type-label">${escapeHTML(item.type || "Materi")} · ${escapeHTML(item.subject)}</span>
        <a class="open-link" href="${safeURL(item.url)}" target="_blank" rel="noopener noreferrer">Buka materi ↗</a>
      </div>
    </article>`).join("");
  count.textContent = `${filtered.length} materi`;
  empty.classList.toggle("show", filtered.length === 0);
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function safeURL(value) {
  try { const u = new URL(value); return ["https:","http:"].includes(u.protocol) ? u.href : "#"; }
  catch { return "#"; }
}
search.addEventListener("input", render);
grade.addEventListener("change", render);
tabs.addEventListener("click", e => {
  const button = e.target.closest("button[data-subject]");
  if (!button) return;
  activeSubject = button.dataset.subject;
  tabs.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t === button));
  render();
});
render();
