import { experience, education, odommoYears } from "./data.js";
import { stories } from "./stories.js";
import { odommoArchive } from "./odommo-archive.js";
import { $, $$, esc, expSlug, eduSlug, storyUrl, initTheme, initLightbox, openLightbox } from "./common.js";

const slug = new URLSearchParams(location.search).get("s") || "";
const NEW = 'target="_blank" rel="noopener"';
const root = $("#story");

const hero = (kicker, title, meta, back = "./") => `
  <section class="story-hero"><div class="wrap">
    <p class="crumb"><a href="${back}">← Md. Shariful Islam</a></p>
    <p class="kicker light">${esc(kicker)}</p>
    <h1>${esc(title)}</h1>
    <div class="story-meta">${meta.filter(Boolean).map(m => `<span>${esc(m)}</span>`).join("")}</div>
  </div></section>`;

const factsBox = f => f && f.length ? `<div class="card"><h3>At a glance</h3><dl>${f.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div>` : "";
const linksBox = (l, title = "Official sources") => l && l.length ? `<div class="card"><h3>${title}</h3><ul>${l.map(([t, u]) => `<li><a href="${u}" ${NEW}>${esc(t)} ↗</a></li>`).join("")}</ul></div>` : "";
const photosGrid = list => list && list.length ? `<div class="story-photos">${list.map((p, i) => `<button class="ph" type="button" data-i="${i}"><img src="${p}" alt="" loading="lazy"></button>`).join("")}</div>` : "";

function render() {
  // 1. Hand-written stories
  if (stories[slug]) {
    const s = stories[slug];
    document.title = `${s.title} | Md. Shariful Islam`;
    root.innerHTML = hero(s.kicker, s.title, [s.dates, s.place]) +
      `<div class="wrap">${s.cover ? `<figure class="story-cover"><img src="${s.cover}" alt=""></figure>` : ""}
      <div class="story"><div class="story-body"><p class="lead">${esc(s.lead)}</p>${s.body.map(p => `<p>${esc(p)}</p>`).join("")}
      ${s.photos && s.photos.length ? `<h2>Photos</h2>${photosGrid(s.photos)}` : ""}</div>
      <aside>${factsBox(s.facts)}${linksBox(s.links)}${s.next ? `<div class="card"><h3>Related</h3><p style="margin:0"><a href="${storyUrl(s.next[0])}">${esc(s.next[1])} →</a></p></div>` : ""}</aside></div></div>`;
    bindPhotos(s.photos.map(p => ({ img: p, c: s.title })));
    return;
  }
  // 2. Experience
  const job = experience.find(e => expSlug(e) === slug);
  if (job) {
    document.title = `${job.role}, ${job.org} | Md. Shariful Islam`;
    const same = experience.filter(e => e.org === job.org && e !== job);
    root.innerHTML = hero(job.org, job.role, [job.dates, job.place, job.type]) +
      `<div class="wrap"><div class="story"><div class="story-body">
        <p class="lead">${esc(job.role)} at ${esc(job.org)}, ${esc(job.dates.replace("–", "to"))}.</p>
        <h2>What I did</h2><ul>${job.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        <h2>Skills used</h2><ul class="tags">${job.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div><aside>${factsBox([["Organisation", job.org], ["Location", job.place], ["Dates", job.dates], ["Type", job.type]])}
      ${same.length ? `<div class="card"><h3>Other roles at ${esc(job.org)}</h3><ul>${same.map(e => `<li><a href="${storyUrl(expSlug(e))}">${esc(e.role)}</a> <span class="fine">${esc(e.dates)}</span></li>`).join("")}</ul></div>` : ""}
      ${linksBox(job.links, "Links")}</aside></div></div>`;
    return;
  }
  // 3. Education
  const ed = education.find(e => eduSlug(e) === slug);
  if (ed) {
    document.title = `${ed.school} | Md. Shariful Islam`;
    root.innerHTML = hero("Education", ed.school, [ed.degree, ed.dates]) +
      `<div class="wrap"><div class="story"><div class="story-body">
        <p class="lead">${esc(ed.degree)}, ${esc(ed.school)} (${esc(ed.dates)}). ${esc(ed.grade)}.</p>
        ${ed.points.length ? `<h2>Details</h2><ul>${ed.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      </div><aside>${factsBox([["Institution", ed.school], ["Programme", ed.degree], ["Dates", ed.dates], ["Result", ed.grade]])}${linksBox(ed.links, "Links")}</aside></div></div>`;
    return;
  }
  // 4. Odommo '19 years
  const m = slug.match(/^odommo-(\d{4})$/);
  if (m && odommoArchive[m[1]]) {
    const y = m[1], items = odommoArchive[y], card = odommoYears.find(o => o.y === y);
    document.title = `Odommo '19 in ${y} | Md. Shariful Islam`;
    const kinds = items.reduce((a, i) => (a[i.k] = (a[i.k] || 0) + 1, a), {});
    const pics = items.filter(i => i.img).map(i => ({ img: i.img, c: `${i.t} (${i.d})` }));
    root.innerHTML = hero("Odommo '19 Youth Foundation", `Odommo '19 in ${y}`, [card ? card.c : "", `${items.length} documented activities`]) +
      `<div class="wrap"><div class="story"><div class="story-body">
        <p class="lead">Everything Odommo '19 recorded on its Facebook page in ${y}, month by month. I co-founded Odommo '19 in October 2018 and have chaired its executive committee for several terms.</p>
        ${items.map(i => `<article class="ev${i.img ? "" : " noimg"}"><div>
          <p class="meta"><b>${esc(i.k)}</b> · ${esc(i.d)}${i.th ? " · " + esc(i.th) : ""}${i.place ? " · " + esc(i.place) : ""}</p>
          <h3>${esc(i.t)}</h3>${i.bn ? `<p class="fine" lang="bn">${esc(i.bn)}</p>` : ""}
          <p>${esc(i.x)}</p>
          ${i.nums.length ? `<ul class="nums">${i.nums.map(([a, b]) => `<li><b>${esc(a)}</b> ${esc(b)}</li>`).join("")}</ul>` : ""}
          ${i.partners ? `<p class="partners">Partners: ${esc(i.partners)}</p>` : ""}
          ${i.link ? `<p><a href="${i.link}" ${NEW}>Original post ↗</a></p>` : ""}
        </div>${i.img ? `<img src="${i.img}" alt="" loading="lazy" data-src="${i.img}">` : ""}</article>`).join("")}
      </div><aside>
        <div class="card"><h3>Other years</h3><div class="year-nav">${odommoYears.map(o => `<a href="${storyUrl("odommo-" + o.y)}" class="${o.y === y ? "on" : ""}">${o.y}</a>`).join("")}</div></div>
        ${factsBox(Object.entries(kinds).map(([k, n]) => [k + "s", String(n)]))}
        ${linksBox([["Odommo '19 on Facebook", "https://www.facebook.com/odommo.19"]], "Source")}
      </aside></div></div>`;
    $$(".ev img").forEach(img => img.addEventListener("click", () => openLightbox(pics, Math.max(0, pics.findIndex(p => p.img === img.dataset.src)))));
    return;
  }
  document.title = "Page not found | Md. Shariful Islam";
  root.innerHTML = hero("Not found", "This page does not exist", []) + `<div class="wrap" style="padding:40px 0 80px"><p><a href="./">Go to the main page</a></p></div>`;
}

function bindPhotos(list) {
  $$(".story-photos .ph").forEach(b => b.addEventListener("click", () => openLightbox(list, +b.dataset.i)));
}

render();
initTheme(); initLightbox();
$("#year").textContent = new Date().getFullYear();
