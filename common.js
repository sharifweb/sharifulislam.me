// Shared helpers for the home page and the detail pages.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const slugify = s => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const expSlug = e => "job-" + slugify(e.role + " " + e.org);
export const eduSlug = e => "edu-" + slugify(e.school);
export const storyUrl = slug => "story.html?s=" + encodeURIComponent(slug);

export function initTheme() {
  const btn = $("#themeBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) {}
  });
}

export function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

// Lightbox: call openLightbox(list, index) where list = [{img, c}]
let lbList = [], lbI = 0;
function lbShow() {
  const it = lbList[lbI]; if (!it) return;
  $("#lbImg").src = it.img; $("#lbImg").alt = it.c || ""; $("#lbCap").textContent = it.c || "";
}
export function openLightbox(list, i) {
  lbList = list; lbI = i; lbShow();
  const lb = $("#lightbox"); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus();
}
export function initLightbox() {
  const lb = $("#lightbox"); if (!lb) return;
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  const step = d => { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); };
  $("#lbClose").onclick = close;
  $("#lbPrev").onclick = () => step(-1);
  $("#lbNext").onclick = () => step(1);
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") step(-1); else if (e.key === "ArrowRight") step(1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
}

export function initReveal() {
  const els = $$(".rv");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
}
