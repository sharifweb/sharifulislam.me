// Shared helpers for the home page and the detail pages.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const slugify = s => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const expSlug = e => "job-" + slugify(e.role + " " + e.org);
export const eduSlug = e => "edu-" + slugify(e.school);
export const storyUrl = slug => "story.html?s=" + encodeURIComponent(slug);

// One "At a glance" number; tools/seo.mjs also writes these into index.html so the page does not jump.
export const statItem = s =>
  `<li><b data-n="${s.n}" data-dec="${s.dec || 0}" data-suf="${esc(s.suffix)}">${s.dec ? s.n.toFixed(s.dec) : s.n.toLocaleString("en-US")}${esc(s.suffix)}</b><span>${esc(s.label)}</span><small>${s.noteHtml || esc(s.note)}</small></li>`;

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

export function initReveal() {
  const els = $$(".rv");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
}

// ---------- organisation logos and flags ----------
// Elements with data-logo="key" get the organisation's logo image once public/logos/manifest.json
// (built at deploy time) has loaded; until then, and when there is no logo, their text stays.
let logoReq = null;
export const loadLogos = () => logoReq ??= fetch("logos/manifest.json").then(r => r.ok ? r.json() : {}).catch(() => ({}));
export const initials = n => String(n).replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(w => /^[A-Z0-9]/.test(w)).slice(0, 2).map(w => w[0]).join("");
export function applyLogos(info, root = document) {
  loadLogos().then(m => {
    const logos = (m && m.logos) || {}, flags = (m && m.flags) || {};
    $$("[data-logo]", root).forEach(el => {
      const k = el.dataset.logo, src = (info[k] && info[k][2]) || logos[k];
      if (!src || el.classList.contains("has-img")) return;
      const img = new Image(); img.alt = el.closest(".lg-chip, .tk") || !info[k] ? "" : info[k][0]; img.decoding = "async";
      img.onload = () => { el.textContent = ""; el.appendChild(img); el.classList.add("has-img"); };
      img.src = src;
    });
    $$("[data-flag]", root).forEach(el => { const f = flags[el.dataset.flag]; if (f) el.innerHTML = `<img src="${f}" alt="">`; });
  });
}
// A square logo tile (falls back to initials) and a logo chip with name, both linking to the organisation.
export function logoTile(info, key, name) {
  const o = info[key] || [name || key, ""];
  return `<span class="lg-tile" data-logo="${esc(key)}" title="${esc(o[0])}">${esc(initials(name || o[0]))}</span>`;
}
export function logoChips(info, keys) {
  return keys.filter(k => info[k]).map(k => `<a class="lg-chip" ${info[k][1] ? `href="${info[k][1]}" target="_blank" rel="noopener"` : ""} title="${esc(info[k][0])}"><span class="lg-img" data-logo="${esc(k)}"></span><span class="lg-name">${esc(info[k][0])}</span></a>`).join("");
}
