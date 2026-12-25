// Build step: writes public/sitemap.xml (home + every detail page) and puts the About text and numbers into
// index.html as plain HTML, so search engines see the main facts without running JavaScript.
import { readFile, writeFile } from "node:fs/promises";
const SITE = "https://www.sharifulislam.me/";
const { stories } = await import("../stories.js");
const { experience, education, countries, odommoYears, about, stats } = await import("../data.js");
const { expSlug, eduSlug, statItem } = await import("../common.js");

const slugs = new Set(Object.keys(stories));
experience.forEach(e => slugs.add(e.story || expSlug(e)));
education.forEach(e => slugs.add(e.story || eduSlug(e)));
countries.forEach(c => c.slug && slugs.add(c.slug));
odommoYears.forEach(o => slugs.add("odommo-" + o.y));
const day = new Date().toISOString().slice(0, 10);
const url = (loc, pr) => `  <url><loc>${loc}</loc><lastmod>${day}</lastmod><priority>${pr}</priority></url>`;
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${url(SITE, "1.0")}
${[...slugs].sort().map(s => url(`${SITE}story.html?s=${encodeURIComponent(s)}`.replace(/&/g, "&amp;"), "0.6")).join("\n")}
</urlset>
`;
await writeFile(new URL("../public/sitemap.xml", import.meta.url), xml);

const idx = new URL("../index.html", import.meta.url);
let html = await readFile(idx, "utf8");
html = html.replace(/<div class="about-text" id="aboutText">[\s\S]*?<\/div><!--\/about-->|<div class="about-text" id="aboutText"><\/div>/,
  `<div class="about-text" id="aboutText">${about.map(p => `<p>${p}</p>`).join("")}</div><!--/about-->`);
html = html.replace(/(<ul class="wrap stats" id="stats">)[\s\S]*?(<\/ul><!--\/stats-->)/, (_, a, b) => a + stats.map(statItem).join("") + b);
await writeFile(idx, html);
console.log(`seo: sitemap ${slugs.size + 1} urls, about text in index.html`);
