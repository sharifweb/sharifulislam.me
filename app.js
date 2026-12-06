import {
  profile, stats, about, facts, iam, highlights, experience, education, journeys, virtualPrograms,
  countries, places, odommo, odommoYears, research, honors, admissions, certs, otherCerts,
  volunteering, skills, languages, gallery, galleryTop, orgs, orgInfo
} from "./data.js";
import { MAP, DOTS } from "./mapdots.js";
import { initFx, constellation } from "./fx.js";
import GCROP from "./gcrop.json";
import { $, $$, esc, expSlug, eduSlug, storyUrl, initTheme, toast, openLightbox, initLightbox, initReveal, applyLogos, logoTile } from "./common.js";

const NEW = 'target="_blank" rel="noopener"';

/* ---------- hero ---------- */
$("#badges").innerHTML = profile.badges.map(b =>
  `<a class="badge" href="${storyUrl(b.slug)}" ${NEW}><b>${esc(b.t)}</b><span>${esc(b.s)}</span></a>`).join("");

// Hero effects: orbiting programme flags, credential chips, constellation canvas, cursor spotlight, photo parallax
(() => {
  const flags = [["us", "USA"], ["se", "Sweden"], ["pl", "Poland"], ["hu", "Hungary"], ["eg", "Egypt"], ["my", "Malaysia"], ["ru", "Russia"], ["bd", "Bangladesh"]];
  $("#orbFlags").innerHTML = flags.map(([f, n], i) => `<span class="orb" style="--ang:${(360 / flags.length) * i}deg" title="${n}"><span class="flag" data-flag="${f}"></span></span>`).join("");
  $("#heroChips").innerHTML = [["Lecturer", "DIU"], ["COP30 Simulation", "Head of Delegation"], ["Erasmus+", "Sweden"]]
    .map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("");
  const hero = $(".hero"), photo = $("#heroPhoto");
  const setR = () => { const o = $(".orbit.o1"); if (o) o.style.setProperty("--R", o.clientWidth / 2 + "px"); }; setR(); addEventListener("resize", setR);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    hero.style.setProperty("--mx", x + "px"); hero.style.setProperty("--my", y + "px");
    if (!still) { const dx = x / r.width - .5, dy = y / r.height - .5; photo.style.setProperty("--tx", (dx * 14).toFixed(1) + "px"); photo.style.setProperty("--ty", (dy * 10).toFixed(1) + "px"); }
  });
  constellation(hero, $("#heroCanvas"));
})();

// Fast typewriter: types each role quickly, holds briefly, erases quickly.
(() => {
  const el = $("#typeWord"), words = profile.roles;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = words[0]; return; }
  let w = 0, i = 0, del = false;
  const tick = () => {
    const word = words[w];
    i += del ? -1 : 1;
    el.textContent = word.slice(0, i);
    let wait = del ? 22 : 45;
    if (!del && i === word.length) { del = true; wait = 1400; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 250; }
    setTimeout(tick, wait);
  };
  tick();
})();

/* ---------- stats ---------- */
$("#stats").innerHTML = stats.map(s =>
  `<li><b data-n="${s.n}" data-dec="${s.dec || 0}" data-suf="${esc(s.suffix)}">${s.dec ? s.n.toFixed(s.dec) : s.n.toLocaleString("en-US")}${esc(s.suffix)}</b><span>${esc(s.label)}</span><small>${s.noteHtml || esc(s.note)}</small></li>`).join("");
(() => {
  const nums = $$("#stats b");
  const run = b => {
    const n = +b.dataset.n, dec = +b.dataset.dec, suf = b.dataset.suf, t0 = performance.now(), d = 1100;
    const f = t => { const p = Math.min(1, (t - t0) / d), v = n * (1 - Math.pow(1 - p, 3));
      b.textContent = (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")) + suf; if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .6 });
  nums.forEach(b => io.observe(b));
})();

/* ---------- explore ---------- */
const EXPLORE = [
  ["about", "About", "Who I am, in six roles and six highlights"],
  ["experience", "Experience", "Teaching, operations and sales roles"],
  ["education", "Education", "DIU, Erasmus+ Sweden, UMBC and more"],
  ["global", "Global journey", "14 countries and 12+ programmes"],
  ["odommo", "Odommo '19", "The youth foundation I co-founded, year by year"],
  ["research", "Research", "Published papers, thesis and ongoing work"],
  ["honors", "Honours", "Awards, selections and scholarships"],
  ["certificates", "Certificates", "Programme and training certificates"],
  ["volunteering", "Volunteering", "Community work since 2019"],
  ["skills", "Skills & languages", "Operations, teaching, climate and tools"],
  ["gallery", "Gallery", "Photos from stages, classrooms and fieldwork"],
  ["contact", "Contact", "Book a time, email, CV"]
];
const EXC = ["#7b3fe4", "#2f6fed", "#0e9f8f", "#e0558a", "#f08c2e", "#5b4ce0", "#d4a017", "#1d9bd1", "#2fa36b", "#c4469e", "#e05a47", "#6a2bd4"];
$("#exploreGrid").innerHTML = EXPLORE.map(([id, t, d], i) =>
  `<a href="#${id}" data-explore data-n="${String(i + 1).padStart(2, "0")}" style="--c:${EXC[i % EXC.length]}"><span class="n">${String(i + 1).padStart(2, "0")}</span><b>${esc(t)}</b><span>${esc(d)}</span><i class="ex-go" aria-hidden="true">→</i></a>`).join("");

/* ---------- ticker ---------- */
const tick = orgs.filter(k => orgInfo[k]).map(k => `<a class="tk" href="${orgInfo[k][1]}" ${NEW} aria-label="${esc(orgInfo[k][0])}" data-name="${esc(orgInfo[k][0])}"><span class="tk-logo" data-logo="${k}">${esc(orgInfo[k][0])}</span></a>`).join("");
$("#ticker").innerHTML = tick + tick;

/* ---------- about ---------- */
$("#aboutText").innerHTML = about.map(p => `<p>${p}</p>`).join("");
$("#facts").innerHTML = `<dl>${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
const IAM_ICO = [
  '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/>',
  '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
  '<path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19l7-7"/>'];
const IAM_C = ["#7b3fe4", "#2f6fed", "#e0558a", "#f08c2e", "#2fa36b", "#0e9f8f"];
$("#iam").innerHTML = iam.map((c, i) => `<article class="card rv" style="--c:${IAM_C[i % 6]}"><span class="iam-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${IAM_ICO[i % 6]}</svg></span><h4>${esc(c.t)}</h4><p>${esc(c.x)}</p></article>`).join("");
$("#highlights").innerHTML = highlights.map(h =>
  `<a class="card hl rv" href="${storyUrl(h.slug)}" ${NEW}><img src="${h.img}" alt="" loading="lazy"><div class="in"><span class="tag">${esc(h.tag)}</span><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p><span class="more">Read the full story</span></div></a>`).join("");

/* ---------- experience with year filter ---------- */
const YEARS = ["2026", "2025", "2024", "2023", "2022", "Earlier"];
$("#timeline").innerHTML = experience.map(e => {
  const shown = e.points.slice(0, 2), rest = e.points.slice(2);
  return `<li class="tl rv" data-y0="${e.y0}" data-y1="${e.y1}">
    <article class="card">
      <div class="when">${esc(e.dates)}<i class="sep"></i>${esc(e.type)}</div>
      <div class="tl-head">${logoTile(orgInfo, e.logo, e.org)}<div><h3>${esc(e.role)}</h3>
      <p class="org">${e.url ? `<a href="${e.url}" ${NEW}>${esc(e.org)}</a>` : esc(e.org)}<i class="sep"></i>${esc(e.place)}</p></div></div>
      <ul>${shown.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      ${rest.length ? `<details><summary>+${rest.length} more</summary><ul>${rest.map(p => `<li>${esc(p)}</li>`).join("")}</ul></details>` : ""}
      <div class="card-foot"><span></span><a class="more" href="${storyUrl(e.story || expSlug(e))}" ${NEW}>Full page</a></div>
    </article></li>`;
}).join("");
(() => {
  const count = y => experience.filter(e => y === "Earlier" ? e.y0 < 2022 : e.y0 <= +y && e.y1 >= +y).length;
  $("#expFilters").innerHTML = [`<button class="chip" type="button" data-y="all" aria-pressed="true">All<sup>${experience.length}</sup></button>`]
    .concat(YEARS.map(y => `<button class="chip" type="button" data-y="${y}" aria-pressed="false">${y}<sup>${count(y)}</sup></button>`)).join("");
  $("#expFilters").addEventListener("click", ev => {
    const b = ev.target.closest(".chip"); if (!b) return;
    $$("#expFilters .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    const y = b.dataset.y;
    $$("#timeline .tl").forEach(li => {
      const y0 = +li.dataset.y0, y1 = +li.dataset.y1;
      const ok = y === "all" || (y === "Earlier" ? y0 < 2022 : y0 <= +y && y1 >= +y);
      li.classList.toggle("hide", !ok); if (ok) li.classList.add("in");
    });
  });
})();

/* ---------- education ---------- */
$("#edu").innerHTML = education.map(e =>
  `<article class="card rv"><div class="tl-head">${logoTile(orgInfo, e.logo, e.school)}<div><span class="dates">${esc(e.dates)}</span><h3>${e.url ? `<a class="plain" href="${e.url}" ${NEW}>${esc(e.school)}</a>` : esc(e.school)}</h3></div></div><p class="org" style="margin:8px 0 0">${esc(e.degree)}</p><span class="grade">${esc(e.grade)}</span>
  ${e.nums ? `<ul class="enums">${e.nums.map(([n, l]) => `<li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join("")}</ul>` : ""}
  ${e.points.length ? `<ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
  <div class="card-foot"><span></span><a class="more" href="${storyUrl(e.story || eduSlug(e))}" ${NEW}>Full page</a></div></article>`).join("");

/* ---------- global: map, countries, journeys ---------- */
(() => {
  const svg = $("#worldMap"), pop = $("#mapPop"), fig = $("#mapFig"), { w, h, lon0, lon1, lat0, lat1 } = MAP;
  const xy = p => [(p.lon - lon0) / (lon1 - lon0) * w, (lat1 - p.lat) / (lat1 - lat0) * h];
  const home = places.find(p => p.kind === "home"), [hx, hy] = xy(home);
  svg.setAttribute("viewBox", "110 22 800 205"); // zoomed on USA, Europe, Egypt and Bangladesh (no empty oceans)
  let arcs = "", pins = "", labels = "";
  let planes = "";
  places.filter(p => p.kind === "programme").forEach((p, k) => {
    const [x, y] = xy(p), mx = (x + hx) / 2, my = Math.min(y, hy) - Math.abs(x - hx) * 0.28;
    planes += `<g class="plane"><path d="M7 0 L-5 -5 L-3 0 L-5 5 Z M1 0 L-2 -9 L-4 -9 L-3 0 L-4 9 L-2 9 Z"/><animateMotion dur="${(6 + k * .9).toFixed(1)}s" begin="${(k * .7).toFixed(1)}s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1"><mpath href="#arc${k}"/></animateMotion></g>`;
    arcs += `<path class="arc" id="arc${k}" d="M${hx.toFixed(1)} ${hy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/>`;
  });
  places.forEach((p, i) => {
    const [x, y] = xy(p);
    pins += `<circle class="pin ${p.kind}" data-c="${esc(p.c)}" data-i="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.kind === "visit" ? 4 : 5.5}" tabindex="0" role="button" aria-label="${esc(p.c)}"><title>${esc(p.c)}</title></circle>`;
  });
  [["Dhaka", 8, 16], ["Baltimore", -14, -12], ["Västerås", -20, -12], ["Cairo", -12, 20], ["Warsaw", 9, -4], ["Hollókő", 9, 14]].forEach(([n, dx, dy]) => {
    const p = places.find(q => q.n === n); if (!p) return; const [x, y] = xy(p);
    labels += `<text class="lbl" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}">${esc(p.c)}</text>`;
  });
  // Countries visited (not programmes) sit close together in Europe: list their names in a column
  // over the Atlantic with thin leader lines to each dot.
  const vis = places.filter(p => p.kind === "visit").map(p => ({ p, xy: xy(p) })).sort((a, b) => a.xy[1] - b.xy[1]);
  const colX = Math.min(...vis.map(v => v.xy[0])) - 52, y0 = 40, step = 15;
  vis.forEach((v, i) => {
    const ly = y0 + i * step, [x, y] = v.xy;
    labels += `<path class="lead" d="M${(colX + 3).toFixed(1)} ${(ly - 3.5).toFixed(1)} L${(colX + 18).toFixed(1)} ${(ly - 3.5).toFixed(1)} L${(x - 4).toFixed(1)} ${y.toFixed(1)}"/><text class="lbl vlbl" text-anchor="end" x="${colX.toFixed(1)}" y="${ly}">${esc(v.p.c)}</text>`;
  });
  svg.innerHTML = `<defs><radialGradient id="pinGlow"><stop offset="0" stop-color="#f4b63f" stop-opacity=".9"/><stop offset="1" stop-color="#f4b63f" stop-opacity="0"/></radialGradient></defs><path class="dots" d="${DOTS}"/><g>${arcs}</g><circle class="home-pulse" cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="6"/><circle class="home-pulse p2" cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="6"/>${matchMedia("(prefers-reduced-motion: reduce)").matches ? "" : `<g class="planes">${planes}</g>`}${pins}${labels}`;
  $$(".arc", svg).forEach(a => a.style.setProperty("--len", Math.ceil(a.getTotalLength())));
  { const sc = $("#mapScroll"); const mid = () => { if (sc.scrollWidth > sc.clientWidth) sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) / 2; }; mid(); addEventListener("load", mid); }
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { svg.classList.add("drawn"); io.disconnect(); } }, { threshold: .3 });
  io.observe(svg);

  const show = (name, anchor) => {
    const c = countries.find(k => k.n === name); if (!c) return;
    pop.innerHTML = `<button class="x" type="button" aria-label="Close">×</button><b>${esc(c.n)}</b>${esc(c.note)}${c.slug ? `<br><a href="${storyUrl(c.slug)}" ${NEW}>Read more</a>` : ""}`;
    pop.hidden = false;
    const fr = fig.getBoundingClientRect();
    let x, y;
    if (anchor) { const r = anchor.getBoundingClientRect(); x = r.left - fr.left + r.width / 2; y = r.top - fr.top; }
    else { const p = places.find(q => q.c === name); const pin = p && $(`.pin[data-i="${places.indexOf(p)}"]`, svg); const r = pin.getBoundingClientRect(); x = r.left - fr.left; y = r.top - fr.top; }
    const pw = Math.min(280, fr.width - 20);
    pop.style.left = Math.max(10, Math.min(x - pw / 2, fr.width - pw - 10)) + "px";
    pop.style.top = Math.max(10, y - pop.offsetHeight - 12) + "px";
    $$(".pin", svg).forEach(p => p.classList.toggle("on", p.dataset.c === name));
    $$("#countries button").forEach(b => b.classList.toggle("on", b.dataset.c === name));
    $(".x", pop).onclick = () => { pop.hidden = true; $$(".pin.on", svg).forEach(p => p.classList.remove("on")); $$("#countries .on").forEach(b => b.classList.remove("on")); };
  };
  svg.addEventListener("click", e => { const p = e.target.closest(".pin"); if (p) show(p.dataset.c, p); });
  svg.addEventListener("keydown", e => { const p = e.target.closest(".pin"); if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); show(p.dataset.c, p); } });
  $("#countries").innerHTML = countries.map(c => `<li><button type="button" data-c="${esc(c.n)}" class="${c.slug ? "prog" : ""}">${esc(c.n)}</button></li>`).join("");
  $("#countries").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { show(b.dataset.c); fig.scrollIntoView({ behavior: "smooth", block: "center" }); } });
})();
$("#journeys").innerHTML = journeys.map(j =>
  `<a class="jr rv" href="${storyUrl(j.slug)}" ${NEW}><img src="${j.img}" alt="" loading="lazy"><div class="in"><span class="where">${esc(j.city)}, ${esc(j.country)}<i class="sep"></i>${esc(j.year)}</span><h3>${esc(j.title)}</h3><span class="host">${esc(j.host)}</span><p>${esc(j.text)}</p><span class="more">Read more</span></div></a>`).join("");
$("#virtual").innerHTML = virtualPrograms.map(v => `<li>${esc(v)}</li>`).join("");

/* ---------- odommo ---------- */
$("#odIntro").textContent = odommo.intro;
$("#odStats").innerHTML = odommo.stats.map(s => `<li><b>${esc(s.n)}</b><span>${esc(s.l)}</span></li>`).join("");
$("#odMore").href = odommo.page;
$("#programmes").innerHTML = odommo.programmes.map(p =>
  `<article class="card prog rv"><img src="${p.img}" alt="" loading="lazy"><div class="in"><h4>${esc(p.t)}</h4><p>${esc(p.d)}</p></div></article>`).join("");
$("#years").innerHTML = odommoYears.map(y =>
  `<a class="yr rv" href="${storyUrl("odommo-" + y.y)}" ${NEW}>${y.img ? `<img src="${y.img}" alt="" loading="lazy">` : ""}<div class="in"><b>${y.y}</b><span>${esc(y.c)}</span></div></a>`).join("");

/* ---------- research ---------- */
$("#researchList").innerHTML = research.map(r =>
  `<article class="card rs rv${r.ongoing ? " ongoing" : ""}"><div><span class="kind">${esc(r.kind)}</span><div class="yr2">${esc(r.year)}</div>${r.ongoing ? `<span class="pill">In progress</span>` : ""}</div><div><h3>${esc(r.title)}</h3>${r.bn ? `<p class="bn" lang="bn">${esc(r.bn)}</p>` : ""}<p class="venue">${esc(r.venue)}</p><p>${r.html || esc(r.text)}</p>${r.url ? `<p style="margin-top:10px"><a class="btn-link" href="${r.url}" ${NEW}>${esc(r.cta || "Read more")} ↗</a></p>` : ""}</div></article>`).join("");

/* ---------- honours, admissions ---------- */
$("#honorList").innerHTML = honors.map(h => {
  const inner = `<b>${esc(h.title)}</b><small>${esc(h.by)}${h.note ? '<i class="sep"></i>' + esc(h.note) : ""}</small>`;
  return `<li><span class="y">${esc(h.year)}</span><div>${h.slug ? `<a href="${storyUrl(h.slug)}" ${NEW}>${inner}</a>` : inner}</div></li>`;
}).join("");
const admCard = a =>
  `<article class="card adm rv"><h4><span class="flag" data-flag="${a.f}"></span>${esc(a.c)}</h4><ul>${a.u.map(([u, url, prog, sch]) => `<li><a href="${url}" ${NEW}>${esc(u)}</a><span>${esc(prog)}</span><em>${esc(sch)}</em></li>`).join("")}</ul></article>`;
{ // three balanced columns: the biggest list alone, the rest shared by height
  const cols = [[], [], []], h = [0, 0, 0];
  [...admissions].sort((a, b) => b.u.length - a.u.length).forEach(a => { const i = h.indexOf(Math.min(...h)); cols[i].push(a); h[i] += a.u.length + 1; });
  $("#admissions").innerHTML = cols.map(c => `<div class="adm-col">${c.map(admCard).join("")}</div>`).join("");
}

/* ---------- certificates ---------- */
$("#certs").innerHTML = certs.map((c, i) =>
  `<button class="card cert rv" type="button" data-i="${i}"><img src="${c.img}" alt="${esc(c.t)}" loading="lazy"><div class="in"><b>${esc(c.t)}</b><small>${esc(c.by)}<i class="sep"></i>${esc(c.d)}</small></div></button>`).join("");
$("#certs").addEventListener("click", e => { const b = e.target.closest(".cert"); if (b) openLightbox(certs.map(c => ({ img: c.img, c: `${c.t}, ${c.by}, ${c.d}` })), +b.dataset.i); });
$("#otherCerts").innerHTML = `<h3 class="sub-head" style="margin-top:28px">Also</h3><ul class="tick">${otherCerts.map(c => `<li>${esc(c)}</li>`).join("")}</ul>`;

/* ---------- volunteering, skills, languages ---------- */
const VOL_C = ["#7b3fe4", "#0e9f8f", "#e0558a", "#2f6fed", "#f08c2e", "#2fa36b", "#c4469e", "#1d9bd1", "#d4a017", "#5b4ce0"];
let volN = 0;
const volCard = v =>
  `<article class="card rv" style="--c:${VOL_C[volN++ % VOL_C.length]}"><h3>${esc(v.role)}</h3><p class="org">${v.url ? `<a href="${v.url}" ${NEW}>${esc(v.org)}</a>` : esc(v.org)}<i class="sep"></i>${esc(v.dates)}</p>${v.x ? `<p>${esc(v.x)}</p>` : ""}${v.list ? `<ul class="vlist">${v.list.map(i => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}${v.slug ? `<p style="margin-top:8px"><a class="more" href="${storyUrl(v.slug)}" ${NEW}>Full page</a></p>` : ""}</article>`;
{ // two columns balanced by text length, so short cards don't leave big gaps
  const cols = [[], []], h = [0, 0];
  volunteering.forEach(v => { const w = 160 + (v.role + v.org + (v.x || "")).length + (v.list || []).reduce((n, i) => n + i.length + 40, 0); const i = h[0] <= h[1] ? 0 : 1; cols[i].push(v); h[i] += w; });
  $("#volList").innerHTML = cols.map(c => `<div class="vol-col">${c.map(volCard).join("")}</div>`).join("");
}
{ // skills: one compact panel, a coloured row per group; languages as ring meters
  const SK_C = ["#7b3fe4", "#0e9f8f", "#2fa36b", "#2f6fed", "#b8862b"];
  const SK_I = [
    '<path d="M4 7h16v12H4z"/><path d="M9 7V5h6v2"/>',
    '<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
    '<path d="M12 21c-5-3-8-7-8-11a8 8 0 0 1 16 0c0 4-3 8-8 11z"/><path d="M12 8v6M9 11h6"/>',
    '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',
    '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>'
  ];
  $("#skillList").innerHTML = skills.map((s, i) => `<div class="sk-row rv" style="--c:${SK_C[i % 5]}"><div class="sk-h"><span class="sk-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${SK_I[i % 5]}</svg></span><h3>${esc(s.g)}</h3><small>${s.s.length}</small></div><ul class="sk-chips">${s.s.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");
  const LC = ["#7b3fe4", "#2f6fed", "#e0558a", "#d4a017"];
  $("#langs").innerHTML = `<h3 class="lg-t">Languages</h3>` + languages.map((l, i) => `<div class="lg rv" style="--p:${l.p};--c:${LC[i % 4]}"><span class="ring"><i>${esc(l.l.slice(0, 2))}</i></span><div><b>${esc(l.l)}</b><small>${esc(l.v)}</small></div></div>`).join("") + `<a class="sk-all" href="https://www.linkedin.com/in/sharif-link/details/skills/" ${NEW}>See all 100 skills on LinkedIn <span>↗</span></a>`;
}

/* Row-first masonry: photos 1 to k fill the top row, so the best-posed photos (listed first) are seen first. */
const galCols = w => w < 560 ? 2 : Math.min(4, Math.max(2, Math.floor((w + 14) / 254)));
function layoutGallery() {
  const grid = $("#galleryGrid"); if (!grid) return;
  const items = [...grid.querySelectorAll(".ph")].sort((a, b) => a.dataset.i - b.dataset.i);
  const k = galCols(grid.clientWidth || 1000);
  const cols = Array.from({ length: k }, () => { const d = document.createElement("div"); d.className = "mcol"; return d; });
  items.filter(p => !p.classList.contains("hide")).forEach((p, n) => cols[n % k].appendChild(p));
  const park = document.createElement("div"); park.hidden = true; items.filter(p => p.classList.contains("hide")).forEach(p => park.appendChild(p));
  grid.replaceChildren(...cols, park); grid.dataset.k = k;
}
addEventListener("resize", () => { const g = $("#galleryGrid"); if (g && +g.dataset.k !== galCols(g.clientWidth)) layoutGallery(); });

/* ---------- gallery (curated list + any extra photos in img/g2/manifest.json) ---------- */
const CATS = { stage: "On stage", campus: "Campus & teaching", awards: "Awards", community: "Community", workshops: "Workshops", abroad: "Abroad", climate: "Climate & COP30" };
function renderGallery(list) {
  $("#galleryGrid").innerHTML = list.map((g, i) =>
    `<button class="ph" type="button" data-i="${i}" data-cat="${g.cat}"><img src="${g.img}" alt="Md. Shariful Islam: ${esc(g.c)}" loading="lazy"${GCROP[g.img] ? ` data-cut="${GCROP[g.img]}" onload="this.style.aspectRatio=this.naturalWidth+'/'+(this.naturalHeight*(1-${GCROP[g.img]}))"` : ""}><figcaption>${esc(g.c)}</figcaption></button>`).join("");
  const n = c => list.filter(g => g.cat === c).length;
  $("#galFilters").innerHTML = [`<button class="chip" type="button" data-c="all" aria-pressed="true">All<sup>${list.length}</sup></button>`]
    .concat(Object.entries(CATS).filter(([c]) => n(c)).map(([c, l]) => `<button class="chip" type="button" data-c="${c}" aria-pressed="false">${l}<sup>${n(c)}</sup></button>`)).join("");
  let visible = list;
  $("#galFilters").onclick = e => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$("#galFilters .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    const c = b.dataset.c;
    $$("#galleryGrid .ph").forEach(p => p.classList.toggle("hide", c !== "all" && p.dataset.cat !== c));
    visible = c === "all" ? list : list.filter(g => g.cat === c);
    layoutGallery();
  };
  layoutGallery();
  $("#galleryGrid").onclick = e => {
    const b = e.target.closest(".ph"); if (!b) return;
    const g = list[+b.dataset.i]; openLightbox(visible, Math.max(0, visible.indexOf(g)));
  };
}
renderGallery(gallery);
Promise.all(["img/g2/manifest.json", "img/r5/gallery/manifest.json", "img/r6/gallery/manifest.json", "img/r7/gallery/manifest.json"].map(u => fetch(u).then(r => r.ok ? r.json() : []).catch(() => []))).then(ls => ls.flat()).then(extra => {
  if (!Array.isArray(extra) || !extra.length) return;
  const have = new Set(gallery.map(g => g.img));
  const order = Object.keys(CATS);
  const all = gallery.concat(extra.filter(g => g && g.img && !have.has(g.img) && CATS[g.cat]));
  const rank = g => { const r = galleryTop.indexOf(g.img); return r < 0 ? 999 : r; };
  all.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || rank(a) - rank(b));
  renderGallery(all);
}).catch(() => {});

/* ---------- contact ---------- */
$("#bookBtn").href = profile.booking || `mailto:${profile.email}`;
$("#mailText").textContent = profile.email;
$("#mailBtn").href = `mailto:${profile.email}`;
$("#copyBtn").onclick = () => navigator.clipboard?.writeText(profile.email).then(() => toast("Email address copied"), () => toast(profile.email));
const ICONS = {
  linkedin: '<path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>',
  scholar: '<path fill="currentColor" d="M5.24 13.77 0 9.5 12 0l12 9.5-5.24 4.27C17.79 11.26 15.13 9.5 12 9.5s-5.79 1.76-6.76 4.27zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/>',
  instagram: '<path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/>',
  x: '<path fill="currentColor" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z"/>',
  facebook: '<path fill="currentColor" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/>'
};
$("#footLinks").innerHTML = profile.links.map(l => `<li><a href="${l.url}" ${NEW}><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[l.icon] || ""}</svg>${esc(l.label)}</a></li>`).join("");
$("#cvBtn").href = profile.cv;
$("#year").textContent = new Date().getFullYear();

/* ---------- nav, back-to-top / back-to-explore ---------- */
initTheme(); initLightbox(); initReveal(); applyLogos(orgInfo); initFx();
const menu = $("#menuBtn"), links = $("#links");
menu.onclick = () => { const o = links.classList.toggle("open"); menu.setAttribute("aria-expanded", o); };
$$("#links a").forEach(a => a.addEventListener("click", () => { links.classList.remove("open"); menu.setAttribute("aria-expanded", false); }));

const toTop = $("#toTop"), toLabel = $("#toTopLabel");
let fromExplore = false;
$$("[data-explore]").forEach(a => a.addEventListener("click", () => { fromExplore = true; toLabel.textContent = "Back to Explore"; toTop.setAttribute("aria-label", "Back to Explore"); }));
toTop.onclick = () => {
  if (fromExplore) { $("#explore").scrollIntoView({ behavior: "smooth" }); fromExplore = false; setTimeout(() => { toLabel.textContent = "Top"; toTop.setAttribute("aria-label", "Back to top"); }, 600); }
  else window.scrollTo({ top: 0, behavior: "smooth" });
};
const secs = $$("main section[id]");
const onScroll = () => {
  toTop.classList.toggle("show", scrollY > 700);
  const y = scrollY + 120; let cur = "";
  secs.forEach(s => { if (s.offsetTop <= y) cur = s.id; });
  $$("#links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
