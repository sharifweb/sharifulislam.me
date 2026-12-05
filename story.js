import { experience, education, odommoYears, countries, orgInfo } from "./data.js";
import { stories } from "./stories.js";
import { odommoArchive } from "./odommo-archive.js";
import { initFx } from "./fx.js";
import { $, $$, esc, expSlug, eduSlug, storyUrl, initTheme, initLightbox, openLightbox, applyLogos, logoChips } from "./common.js";

const slug = new URLSearchParams(location.search).get("s") || "";
const NEW = 'target="_blank" rel="noopener"';
const root = $("#story");

const hero = (kicker, title, meta, cover, orgs = []) => `
  <section class="story-hero${cover ? " has-cover" : ""}">${cover ? `<div class="sh-bg" style="background-image:url('${cover}')"></div>` : ""}<div class="wrap">
    <p class="crumb"><a href="./">← Md. Shariful Islam</a></p>
    <p class="kicker light">${esc(kicker)}</p>
    <h1>${esc(title)}</h1>
    <div class="story-meta">${meta.filter(Boolean).map(m => `<span>${esc(m)}</span>`).join("")}</div>
    ${orgs.length ? `<div class="sh-logos">${orgs.filter(k => orgInfo[k]).map(k => `<a ${orgInfo[k][1] ? `href="${orgInfo[k][1]}" ${NEW}` : ""} title="${esc(orgInfo[k][0])}"><span class="lg-img" data-logo="${esc(k)}">${esc(orgInfo[k][0].split(/\s+/).map(w => w[0]).join("").slice(0, 3))}</span></a>`).join("")}</div>` : ""}
  </div></section>`;

const statsRow = s => s && s.length ? `<div class="enums story-stats">${s.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>` : "";
const factsBox = f => f && f.length ? `<div class="card"><h3>At a glance</h3><dl>${f.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div>` : "";
const linksBox = (l, title = "Official sources") => l && l.length ? `<div class="card"><h3>${title}</h3><ul class="src">${l.map(([t, u]) => `<li><a href="${u}" ${NEW}>${esc(t)} ↗</a></li>`).join("")}</ul></div>` : "";
const orgStrip = keys => keys && keys.length ? `<section class="org-strip"><h2>Organisations</h2><div class="lg-chips">${logoChips(orgInfo, keys)}</div></section>` : "";

// Sections: { h, p: [html], ul: [html], cols, html }
const sectionHtml = s => `<section class="st-sec"><h2>${s.h}</h2>
  ${(s.p || []).map(p => `<p>${p}</p>`).join("")}
  ${s.ul ? `<ul class="st-list${s.cols ? " cols" : ""}">${s.ul.map(i => `<li>${i}</li>`).join("")}</ul>` : ""}
  ${s.html || ""}</section>`;

// Normalise photos: flat list or [{h, list}] → [{h, items:[{img,c}]}]
function photoGroups(photos, title) {
  if (!photos || !photos.length) return [];
  if (typeof photos[0] === "string") return [{ h: "Photos", items: photos.map(p => ({ img: p, c: title })) }];
  return photos.map(g => ({ h: g.h, items: g.list.map(p => (typeof p === "string" ? { img: p, c: g.h } : p)) }));
}

// Extra photos chosen per page: img/r5/story/<slug>/manifest.json → [{img, sec, c}]
async function extraPhotos(keys) {
  const out = [];
  for (const k of keys) {
    try {
      const r = await fetch(`img/r5/story/${k}/manifest.json`);
      if (!r.ok) continue;
      const j = await r.json();
      const list = Array.isArray(j) ? j : (j.photos || []);
      out.push(...list.map(p => ({ img: p.img || p.src, sec: p.sec || p.cat || "More photos", c: p.c || "" })));
    } catch (e) { /* none */ }
  }
  return out;
}

function mergeGroups(groups, extra) {
  const seen = new Set(groups.flatMap(g => g.items.map(i => i.img)));
  for (const p of extra) {
    if (!p.img || seen.has(p.img)) continue;
    seen.add(p.img);
    let g = groups.find(x => x.h.toLowerCase() === String(p.sec).toLowerCase());
    if (!g) { g = { h: p.sec, items: [] }; const cert = groups.findIndex(x => /certificate/i.test(x.h)); cert >= 0 ? groups.splice(cert, 0, g) : groups.push(g); }
    g.items.push({ img: p.img, c: p.c || g.h });
  }
  return groups;
}

function galleryHtml(groups) {
  if (!groups.length) return "";
  let n = 0;
  return `<section class="st-photos"><h2>Photos</h2>${groups.filter(g => g.items.length).map(g => `<div class="ph-group">${g.h ? `<h3>${esc(g.h)} <span>${g.items.length}</span></h3>` : ""}<div class="story-photos">${g.items.map(it => `<button class="ph" type="button" data-i="${n++}" aria-label="Open photo"><img src="${it.img}" alt="${esc(it.c)}" loading="lazy"></button>`).join("")}</div></div>`).join("")}</section>`;
}

function bindPhotos(groups) {
  const list = groups.flatMap(g => g.items);
  $$(".story-photos .ph").forEach(b => b.addEventListener("click", () => openLightbox(list, +b.dataset.i)));
}

// Per-page title, description and canonical link for search engines and link previews.
function setMeta(title, desc) {
  document.title = `${title} | Md. Shariful Islam`;
  const text = String(desc || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
  const d = (text || `${title}: from the portfolio of Md. Shariful Islam (Shariful Islam), Bangladesh.`);
  const dd = d.length > 158 ? d.slice(0, 155).replace(/\s+\S*$/, "") + "…" : d;
  const put = (sel, make) => { let el = document.head.querySelector(sel); if (!el) { el = make(); document.head.appendChild(el); } return el; };
  put('meta[name="description"]', () => { const m = document.createElement("meta"); m.name = "description"; return m; }).content = dd;
  const url = `https://www.sharifulislam.me/story.html?s=${encodeURIComponent(slug)}`;
  put('link[rel="canonical"]', () => { const l = document.createElement("link"); l.rel = "canonical"; return l; }).href = url;
  for (const [k, v] of [["og:title", `${title} | Md. Shariful Islam`], ["og:description", dd], ["og:url", url]]) {
    put(`meta[property="${k}"]`, () => { const m = document.createElement("meta"); m.setAttribute("property", k); return m; }).content = v;
  }
}

async function page({ kicker, title, meta, cover, lead, stats, sections, body, facts, links, linksTitle, aside = "", photos, photoKeys, orgs, next, flat }) {
  setMeta(title, lead);
  let groups = photoGroups(photos, title);
  const draw = () => {
    root.innerHTML = hero(kicker, title, meta, cover, orgs || []) +
      `<div class="wrap">${statsRow(stats)}
      <div class="story"><div class="story-body">
        ${lead ? `<p class="lead">${lead}</p>` : ""}
        ${(body || []).map(p => `<p>${p}</p>`).join("")}
        ${(sections || []).map(sectionHtml).join("")}
      </div>
      <aside>${factsBox(facts)}${linksBox(links, linksTitle)}${aside}${next ? `<div class="card"><h3>Related</h3><p style="margin:0"><a href="${storyUrl(next[0])}">${esc(next[1])} →</a></p></div>` : ""}</aside></div>
      ${galleryHtml(groups)}
      ${orgStrip(orgs)}</div>`;
    bindPhotos(groups);
    applyLogos(orgInfo, root);
  };
  draw();
  const extra = await extraPhotos(photoKeys || []);
  if (extra.length) groups = mergeGroups(groups, extra);
  if (flat && groups.length) groups = [{ h: "", items: groups.flatMap(g => g.items) }];
  if (extra.length || flat) draw();
}

const TRAVEL_IMG = { France: ["img/paris.jpg"] };

function render() {
  // 1. Hand-written stories
  if (stories[slug]) {
    const s = stories[slug];
    return page({ ...s, meta: [s.dates, s.place], photoKeys: slug === "cop30" ? [slug, "egypt-travel"] : [slug] });
  }
  // 2. Experience without its own story
  const job = experience.find(e => expSlug(e) === slug);
  if (job) {
    const same = experience.filter(e => e.org === job.org && e !== job);
    return page({
      kicker: job.org, title: job.role, meta: [job.dates, job.place, job.type],
      lead: `${esc(job.role)} at ${job.url ? `<a href="${job.url}" ${NEW}>${esc(job.org)}</a>` : esc(job.org)}, ${esc(job.dates.replace("–", "to"))}.`,
      sections: [{ h: "What I do", ul: job.points.map(esc) }, { h: "Skills used", html: `<ul class="tags">${job.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` }],
      facts: [["Organisation", job.org], ["Location", job.place], ["Dates", job.dates], ["Type", job.type]],
      aside: same.length ? `<div class="card"><h3>Other roles at ${esc(job.org)}</h3><ul>${same.map(e => `<li><a href="${storyUrl(e.story || expSlug(e))}">${esc(e.role)}</a> <span class="fine">${esc(e.dates)}</span></li>`).join("")}</ul></div>` : "",
      links: job.url ? [[job.org, job.url]] : [], linksTitle: "Links",
      orgs: job.logo ? [job.logo] : [], photoKeys: [slug]
    });
  }
  // 3. Education without its own story
  const ed = education.find(e => eduSlug(e) === slug);
  if (ed) {
    return page({
      kicker: "Education", title: ed.school, meta: [ed.degree, ed.dates],
      lead: `${esc(ed.degree)}, ${esc(ed.school)} (${esc(ed.dates)}). ${esc(ed.grade)}.`,
      sections: ed.points.length ? [{ h: "Details", ul: ed.points.map(esc) }] : [],
      facts: [["Institution", ed.school], ["Programme", ed.degree], ["Dates", ed.dates], ["Result", ed.grade]],
      links: ed.url ? [[ed.school, ed.url]] : [], linksTitle: "Links", orgs: ed.logo ? [ed.logo] : [], photoKeys: [slug]
    });
  }
  // 4. Travel-only countries
  const country = countries.find(c => c.slug === slug && slug.startsWith("travel-"));
  if (country) {
    const key = slug.replace("travel-", "");
    return page({
      kicker: "Travel, 2024", title: country.n, meta: ["February 2024", "Europe tour from Sweden"],
      lead: `I visited ${esc(country.n)} in February 2024 on a tour of Europe during my Erasmus+ semester in Sweden.`,
      sections: [{ h: "Countries on the same tour", html: `<div class="year-nav">${countries.filter(c => (c.slug || "").startsWith("travel-")).map(c => `<a href="${storyUrl(c.slug)}" class="${c === country ? "on" : ""}">${esc(c.n)}</a>`).join("")}</div>` }],
      photos: TRAVEL_IMG[country.n] ? [{ h: "Travel photos", list: TRAVEL_IMG[country.n] }] : [],
      photoKeys: [slug, key], next: ["erasmus-sweden", "My Erasmus+ semester in Sweden"]
    });
  }
  // 5. Odommo '19 years: top events only
  const m = slug.match(/^odommo-(\d{4})$/);
  if (m && odommoArchive[m[1]]) {
    const y = m[1], card = odommoYears.find(o => o.y === y);
    const SKIP = /recruit|council|election|committee (formed|takes)|form launched|registration form|best volunteer|bangabandhu|mujib|junior team|advisory board/i;
    const items = odommoArchive[y].filter(i => (i.img || i.keep) && i.link && !SKIP.test(i.t + " " + i.x));
    setMeta(`Odommo '19 in ${y}`, `Top Odommo '19 Youth Foundation events in ${y}, co-founded by Md. Shariful Islam. ${card ? card.c : ""}`);
    const pics = items.filter(i => i.img).map(i => ({ img: i.img, c: `${i.t} (${i.d})` }));
    root.innerHTML = hero("Odommo '19 Youth Foundation", `Odommo '19 in ${y}`, [card ? card.c : ""], "", ["odommo"]) +
      `<div class="wrap"><div class="story"><div class="story-body">
        <h2 class="top-ev">Top events in this year</h2>
        ${items.map(i => `<article class="ev${i.img ? "" : " noimg"}"><div>
          <p class="meta"><b>${esc(i.k)}</b><i class="sep"></i>${esc(i.d)}${i.place ? '<i class="sep"></i>' + esc(i.place) : ""}</p>
          <h3>${esc(i.t)}</h3>${i.bn ? `<p class="fine bn" lang="bn">${esc(i.bn)}</p>` : ""}
          <p>${esc(i.x)}</p>
          ${i.nums.length ? `<ul class="nums">${i.nums.map(([a, b]) => `<li><b>${esc(a)}</b> ${esc(b)}</li>`).join("")}</ul>` : ""}
          ${i.partners ? `<p class="partners">Partners: ${esc(i.partners)}</p>` : ""}
          <p><a href="${i.link}" ${NEW}>Original post ↗</a></p>
        </div>${i.img ? `<img src="${i.img}" alt="" loading="lazy" data-src="${i.img}">` : ""}</article>`).join("")}
      </div><aside>
        <div class="card"><h3>Other years</h3><div class="year-nav">${odommoYears.map(o => `<a href="${storyUrl("odommo-" + o.y)}" class="${o.y === y ? "on" : ""}">${o.y}</a>`).join("")}</div></div>
        <div class="card"><h3>About Odommo '19</h3><p style="margin:0"><a href="${storyUrl("odommo")}">The full Odommo '19 story →</a></p></div>
        ${linksBox([["Odommo '19 on Facebook", "https://www.facebook.com/odommo.19"]], "Source")}
      </aside></div>${orgStrip(["odommo"])}</div>`;
    $$(".ev img").forEach(img => img.addEventListener("click", () => openLightbox(pics, Math.max(0, pics.findIndex(p => p.img === img.dataset.src)))));
    applyLogos(orgInfo, root);
    return;
  }
  document.title = "Page not found | Md. Shariful Islam";
  root.innerHTML = hero("Not found", "This page does not exist", []) + `<div class="wrap" style="padding:40px 0 80px"><p><a href="./">Go to the main page</a></p></div>`;
}

render();
initTheme(); initLightbox(); initFx();
$("#year").textContent = new Date().getFullYear();
