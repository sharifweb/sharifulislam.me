import {
  profile, stats, about, facts, highlights, experience, education, journeys, virtualPrograms,
  countries, odommo, research, honors, scholarships, certs, otherCerts, projects, volunteering,
  skills, languages, gallery, places, orgs, odommoYears
} from "./data.js";
import { MAP, DOTS } from "./mapdots.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const html = (el, s) => { if (el) el.innerHTML = s; };

/* ---------- render ---------- */
const parts = profile.name.split(" ");
html($("#heroName"), `${esc(parts.slice(0, -1).join(" "))} <span class="accent">${esc(parts.at(-1))}</span>`);
$("#heroLocation").textContent = `${profile.role}, ${profile.org}`;
$("#heroLede").textContent = "I teach IT and management at Daffodil International University, run operations for remote teams, and have led a youth climate and education non-profit since I was 15. " + profile.seeking;
const linkList = profile.links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("");
html($("#heroLinks"), linkList);
html($("#footLinks"), linkList);

html($("#stats"), stats.map((s, i) => `
  <li class="reveal" style="transition-delay:${i * 70}ms">
    <div class="stat-n" data-n="${s.n}" data-dec="${s.dec || 0}" data-pre="${esc(s.pre || "")}" data-suf="${esc(s.suffix || "")}">${esc(s.pre || "")}${s.dec ? s.n.toFixed(s.dec) : s.n}${esc(s.suffix || "")}</div>
    <div class="stat-l">${esc(s.label)}</div>
    <div class="stat-note">${esc(s.note)}</div>
  </li>`).join(""));

html($("#aboutText"), about.map(p => `<p>${esc(p)}</p>`).join(""));
html($("#facts"), `<dl>${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`);
html($("#highlights"), highlights.map((h, i) => `
  <article class="hl reveal" style="transition-delay:${(i % 3) * 90}ms">
    <div class="ph"><img src="${h.img}" alt="${esc(h.title)}" loading="lazy"></div>
    <div class="body"><span class="tag">${esc(h.tag)}</span><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>
  </article>`).join(""));

/* experience */
const groups = [["all", "All"], ["academia", "Teaching"], ["ops", "Operations & sales"], ["leadership", "Leadership"], ["early", "Early career"]];
html($("#expFilters"), groups.map(([k, l], i) => {
  const c = k === "all" ? experience.length : experience.filter(e => e.group === k).length;
  return `<button class="chip" type="button" data-f="${k}" aria-pressed="${i === 0}">${l}<span class="count">${c}</span></button>`;
}).join(""));
html($("#timeline"), experience.map(e => {
  const first = e.points.slice(0, 3), rest = e.points.slice(3);
  return `
  <li class="tl reveal" data-group="${e.group}">
    <article class="tl-card">
      <div class="tl-top">
        <div><h3 class="tl-role">${esc(e.role)}</h3><div class="tl-org">${esc(e.org)}</div></div>
        <div class="tl-meta"><strong>${esc(e.dates)}</strong>${esc(e.type)} · ${esc(e.place)}</div>
      </div>
      <ul>${first.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      ${rest.length ? `<details><summary>${rest.length} more</summary><ul>${rest.map(p => `<li>${esc(p)}</li>`).join("")}</ul></details>` : ""}
      <div class="pills">${e.tags.map(t => `<span class="pill">${esc(t)}</span>`).join("")}</div>
    </article>
  </li>`;
}).join(""));
$("#expFilters").addEventListener("click", ev => {
  const b = ev.target.closest(".chip"); if (!b) return;
  $$(".chip", $("#expFilters")).forEach(c => c.setAttribute("aria-pressed", c === b));
  const f = b.dataset.f;
  $$(".tl").forEach(li => {
    const show = f === "all" || li.dataset.group === f;
    li.classList.toggle("hide", !show);
    if (show) li.classList.add("in");
  });
});

/* education */
html($("#edu"), education.map((e, i) => `
  <article class="edu-card reveal ${i === 0 ? "main" : ""}">
    <div class="dates">${esc(e.dates)}</div>
    <h3>${esc(e.school)}</h3>
    <div class="deg">${esc(e.degree)}</div>
    <span class="grade">${esc(e.grade)}</span>
    ${e.points.length ? (i === 0 ? `<ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`
      : `<details><summary>Read more</summary><ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></details>`) : ""}
  </article>`).join(""));

/* global */
html($("#journeys"), journeys.map((j, i) => `
  <article class="stamp reveal" style="transition-delay:${(i % 3) * 90}ms">
    <div class="ph"><img src="${j.img}" alt="${esc(j.title)}" loading="lazy">
      <div class="visa" aria-hidden="true"><span><b>${esc(j.country)}</b>${esc(j.year.split(" ").at(-1))}</span></div></div>
    <div class="body"><div class="when">${esc(j.city)}, ${esc(j.country)} · ${esc(j.year)}</div>
      <h3>${esc(j.title)}</h3><div class="host">${esc(j.host)}</div><p>${esc(j.text)}</p></div>
  </article>`).join(""));
html($("#virtual"), virtualPrograms.map(v => `<li>${esc(v)}</li>`).join(""));
html($("#countries"), countries.map(c => `<li class="${c === "Bangladesh" ? "home" : ""}">${esc(c)}</li>`).join(""));

/* odommo */
$("#odIntro").textContent = odommo.intro;
html($("#odStats"), odommo.stats.map(s => `<li><b>${esc(s.n)}</b><span>${esc(s.l)}</span></li>`).join(""));
html($("#programmes"), odommo.programmes.map((p, i) => `
  <article class="prog reveal" tabindex="0" style="transition-delay:${(i % 3) * 90}ms">
    <img src="${p.img}" alt="${esc(p.t)}" loading="lazy">
    <div class="ov"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>
  </article>`).join(""));

/* research */
html($("#researchList"), research.map(r => `
  <article class="paper reveal">
    <div><div class="k">${esc(r.kind)}</div><div class="y">${esc(r.year || "Book")}</div></div>
    <div><h3>${esc(r.title)}</h3><div class="venue">${esc(r.venue)}</div><p>${esc(r.text)}</p>
      ${r.url ? `<a class="read" href="${esc(r.url)}" target="_blank" rel="noopener">Read the paper ↗</a>` : ""}</div>
  </article>`).join(""));

/* honours */
html($("#honorList"), honors.map(h => `
  <li class="reveal"><div class="yr">${esc(h.year)}</div>
    <div><div class="ht">${esc(h.title)}</div><div class="hb">${esc(h.by)}</div>${h.note ? `<div class="hn">${esc(h.note)}</div>` : ""}</div></li>`).join(""));
const ledger = rows => rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
html($("#schReceived"), ledger(scholarships.received));

/* certificates */
html($("#certs"), certs.map((c, i) => `
  <button class="cert reveal" type="button" data-lb="certs" data-i="${i}">
    <div class="ph"><img src="${c.img}" alt="${esc(c.t)}" loading="lazy"></div>
    <div class="body"><strong>${esc(c.t)}</strong><span>${esc(c.by)} · ${esc(c.d)}</span></div>
  </button>`).join(""));
$("#otherCerts").textContent = "Also: " + otherCerts.join(" · ");

/* projects + volunteering */
html($("#projectList"), projects.map(p => `
  <article class="proj reveal"><h3>${esc(p.t)}</h3><div class="d">${esc(p.d)}</div><p>${esc(p.x)}</p></article>`).join(""));
html($("#volList"), volunteering.map(v => `
  <article class="vol-item reveal"><h4>${esc(v.role)}</h4><div class="o">${esc(v.org)}</div><div class="d">${esc(v.dates)}</div><p>${esc(v.x)}</p></article>`).join(""));

/* skills */
html($("#skillList"), skills.map(g => `
  <div class="skill-g reveal"><h3>${esc(g.g)}</h3><div class="pills">${g.s.map(s => `<span class="pill">${esc(s)}</span>`).join("")}</div></div>`).join(""));
html($("#langs"), languages.map(l => `
  <div class="lang"><div class="top"><b>${esc(l.l)}</b><span>${esc(l.v)}</span></div><div class="bar"><i style="--w:${l.p}%"></i></div></div>`).join(""));

/* gallery */
const cats = [["all", "All"], ["stage", "On stage & speaking"], ["awards", "Awards & competitions"], ["community", "Volunteering & community"], ["workshops", "Workshops & teamwork"], ["classroom", "Teaching & classroom"], ["abroad", "Abroad"], ["climate", "Climate & policy"]];
const catLabel = Object.fromEntries(cats);
html($("#galFilters"), cats.map(([k, l], i) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${i === 0}">${l}<sup>${k === "all" ? gallery.length : gallery.filter(g => g.cat === k).length}</sup></button>`).join(""));
html($("#galleryGrid"), gallery.map((g, i) => `
  <button class="g-item" type="button" data-cat="${g.cat}" data-lb="gallery" data-i="${i}">
    <img src="${g.img}" alt="${esc(g.c)}" loading="lazy"><em class="g-tag">${esc(catLabel[g.cat])}</em><span>${esc(g.c)}</span>
  </button>`).join(""));
$("#galFilters").addEventListener("click", ev => {
  const b = ev.target.closest(".chip"); if (!b) return;
  $$(".chip", $("#galFilters")).forEach(c => c.setAttribute("aria-pressed", c === b));
  $$(".g-item").forEach(g => g.classList.toggle("hide", !(b.dataset.f === "all" || g.dataset.cat === b.dataset.f)));
});

/* ticker */
const tick = orgs.map(o => `<span>${esc(o)}</span>`).join("");
html($("#ticker"), tick + orgs.map(o => `<span aria-hidden="true">${esc(o)}</span>`).join(""));

/* world map */
(() => {
  const svg = $("#worldMap"), { w, h, lon0, lon1, lat0, lat1 } = MAP;
  const xy = p => [(p.lon - lon0) / (lon1 - lon0) * w, (lat1 - p.lat) / (lat1 - lat0) * h];
  const home = places.find(p => p.kind === "home"), [hx, hy] = xy(home);
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  let arcs = "", pins = "", labels = "";
  places.filter(p => p.kind === "programme").forEach(p => {
    const [x, y] = xy(p), mx = (x + hx) / 2, my = Math.min(y, hy) - Math.abs(x - hx) * 0.28;
    arcs += `<path class="arc" d="M${hx.toFixed(1)} ${hy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/>`;
  });
  places.forEach(p => {
    const [x, y] = xy(p);
    pins += `<circle class="pin ${p.kind}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.kind === "visit" ? 3 : 4.5}"><title>${esc(p.n)}${p.y ? ", " + p.y : ""}</title></circle>`;
  });
  [["Dhaka", 8, 16], ["Baltimore", -30, -10], ["Västerås", -20, -10], ["Cairo", -12, 18], ["Warsaw", 8, -4], ["Hollókő", 8, 14]].forEach(([n, dx, dy]) => {
    const p = places.find(q => q.n === n); if (!p) return; const [x, y] = xy(p);
    labels += `<text class="lbl" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}">${esc(n)}</text>`;
  });
  svg.innerHTML = `<path class="dots" d="${DOTS}"/><g>${arcs}</g><circle class="pulse" cx="${hx}" cy="${hy}" r="5"/>${pins}${labels}`;
  $$(".arc", svg).forEach(a => a.style.setProperty("--len", Math.ceil(a.getTotalLength())));
})();

/* Odommo film strip */
const film = $("#film");
html(film, odommoYears.map(f => `
  <figure class="frame"><div class="ph"><img src="${f.img}" alt="${esc(f.c)}" loading="lazy" draggable="false"></div>
    <div class="yr">${esc(f.y)}</div><figcaption>${esc(f.c)}</figcaption></figure>`).join(""));
const filmStep = () => film.querySelector(".frame").offsetWidth + 16;
$("#filmPrev").addEventListener("click", () => film.scrollBy({ left: -filmStep() * 2, behavior: "smooth" }));
$("#filmNext").addEventListener("click", () => film.scrollBy({ left: filmStep() * 2, behavior: "smooth" }));
let dragX = null, dragLeft = 0;
film.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; dragX = e.clientX; dragLeft = film.scrollLeft; film.classList.add("drag"); });
addEventListener("pointermove", e => { if (dragX !== null) film.scrollLeft = dragLeft - (e.clientX - dragX); });
addEventListener("pointerup", () => { dragX = null; film.classList.remove("drag"); });

/* footer icons */
const ICONS = {
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.4 7H4v.6l8 5.6 8-5.6V7h-.4z"/>',
  LinkedIn: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4z"/>',
  "Google Scholar": '<path d="M12 3 1 10l4 2.6V17c0 2 3.1 4 7 4s7-2 7-4v-4.4l2-1.3V17h2v-7z"/>',
  Facebook: '<path d="M14 8V6.5c0-.8.2-1.5 1.5-1.5H17V2h-2.6C11.6 2 11 4 11 6v2H9v3h2v11h3V11h2.6l.4-3z"/>',
  GitHub: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>'
};
html($("#footIcons"), [{ label: "mail", url: "mailto:" + profile.email }, ...profile.links].filter(l => ICONS[l.label]).map(l =>
  `<li><a href="${esc(l.url)}" ${l.label === "mail" ? "" : 'target="_blank" rel="noopener"'} aria-label="${l.label === "mail" ? "Email" : esc(l.label)}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[l.label]}</svg></a></li>`).join(""));

/* contact */
$("#seeking").textContent = profile.seeking + " I am also open to teaching, research assistant and operations roles, and to speaking about youth climate action.";
$("#mailBtn").href = "mailto:" + profile.email + "?subject=" + encodeURIComponent("Hello from your website");
["#cvBtn", "#cvBtn2"].forEach(id => { const a = $(id); a.href = profile.cv; a.setAttribute("download", "Md-Shariful-Islam-CV.pdf"); });
const bookBtn = $("#bookBtn");
if (profile.booking) { bookBtn.href = profile.booking; $("#book").classList.add("live"); }
else {
  bookBtn.href = "mailto:" + profile.email + "?subject=" + encodeURIComponent("Request for a call") + "&body=" + encodeURIComponent("Hello Sharif,\n\nI would like to book a short call. Times that suit me (with my time zone):\n\n");
  bookBtn.removeAttribute("target");
  bookBtn.textContent = "Request a time by email";
  $("#bookText").textContent = "Send me two or three times that suit you and I will reply with a calendar invite and a Google Meet link.";
}
$("#mailText").textContent = profile.email;
$("#year").textContent = new Date().getFullYear();

/* ---------- behaviour ---------- */
// theme
const root = document.documentElement;
$("#themeBtn").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
});

// mobile menu
const links = $("#links"), menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
links.addEventListener("click", e => { if (e.target.tagName === "A") { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });

// scroll progress, nav shadow, back-to-top
const bar = $("#progress"), nav = $("#nav"), toTop = $("#toTop");
const onScroll = () => {
  const h = document.documentElement;
  const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  bar.style.width = (p * 100).toFixed(2) + "%";
  nav.classList.toggle("scrolled", h.scrollTop > 10);
  toTop.classList.toggle("show", h.scrollTop > 900);
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

// active section in nav
const navLinks = $$(".links a");
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

// spotlight that follows the mouse on cards
$$(".hl, .tl-card, .paper, .cc, .proj, .edu-card, .skill-g, .vol-item").forEach(el => {
  el.classList.add("spot");
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (e.clientX - r.left) + "px");
    el.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
});

// count-up
const countUp = el => {
  const n = parseFloat(el.dataset.n), dec = +el.dataset.dec, pre = el.dataset.pre, suf = el.dataset.suf;
  if (reduced) return;
  const t0 = performance.now(), dur = 1500;
  const step = t => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = pre + (n * e).toFixed(dec) + suf;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    const n = en.target.querySelector(".stat-n"); if (n) countUp(n);
    io.unobserve(en.target);
  });
}, { threshold: 0.12 });
$$(".reveal, .lang").forEach(el => io.observe(el));

// rotating roles
const rot = $("#rotWord"), rotLabel = $(".rot-label"); let ri = 0;
const art = w => /^[aeiou]/i.test(w) ? "I am an" : "I am a";
rot.textContent = profile.roles[0]; rotLabel.textContent = art(profile.roles[0]);
if (!reduced) setInterval(() => {
  rot.classList.add("out");
  setTimeout(() => { ri = (ri + 1) % profile.roles.length; rot.textContent = profile.roles[ri]; rotLabel.textContent = art(profile.roles[ri]); rot.classList.remove("out"); }, 350);
}, 2800);

// lightbox (gallery + certificates)
const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
const sets = {
  gallery: () => $$(".g-item:not(.hide)").map(b => gallery[+b.dataset.i]).map(g => ({ src: g.img, cap: g.c })),
  certs: () => certs.map(c => ({ src: c.img, cap: `${c.t} · ${c.by}, ${c.d}` }))
};
let cur = [], idx = 0, lastFocus = null;
const show = () => { lbImg.src = cur[idx].src; lbImg.alt = cur[idx].cap; lbCap.textContent = cur[idx].cap; };
const openLb = (set, src) => {
  cur = sets[set](); idx = Math.max(0, cur.findIndex(x => x.src === src));
  lastFocus = document.activeElement; show(); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus();
};
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
const move = d => { idx = (idx + d + cur.length) % cur.length; show(); };
document.addEventListener("click", e => {
  const t = e.target.closest("[data-lb]"); if (!t) return;
  const src = t.querySelector("img").getAttribute("src");
  openLb(t.dataset.lb, src);
});
$("#lbClose").addEventListener("click", closeLb);
$("#lbPrev").addEventListener("click", () => move(-1));
$("#lbNext").addEventListener("click", () => move(1));
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") move(-1);
  if (e.key === "ArrowRight") move(1);
});

// copy email + print
const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2200); };
$("#copyBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(profile.email); toast("Email address copied"); }
  catch (e) { toast(profile.email); }
});
$("#printBtn").addEventListener("click", () => {
  $$(".reveal").forEach(el => el.classList.add("in"));
  $$(".tl-card details").forEach(d => d.open = true);
  window.print();
});
