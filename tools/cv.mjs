// Makes public/cv/Md-Shariful-Islam-CV.pdf from data.js, so the CV always says the same as the site.
// Not part of the build (needs Playwright). Run it after changing data.js:  node tools/cv.mjs
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import {
  profile, stats, about, experience, education, journeys, virtualPrograms,
  research, honors, certs, otherCerts, volunteering, skills, languages
} from "../data.js";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = fileURLToPath(new URL("..", import.meta.url));
const out = root + "public/cv/Md-Shariful-Islam-CV.pdf";

const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const plain = h => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'");
const join = (...a) => a.filter(Boolean).join(", ");
const font = async (family, weight, file, range) =>
  `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${(await readFile(`${root}public/fonts/${file}`)).toString("base64")}) format("woff2")${range ? `;unicode-range:${range}` : ""}}`;
const EXT = "U+0100-02BA,U+1E00-1E9F,U+20A0-20C0";
const fonts = (await Promise.all([
  ...[400, 500, 600, 700].map(w => font("Poppins", w, `poppins-${w}.woff2`)),
  font("Poppins", 400, "poppins-400-ext.woff2", EXT), font("Poppins", 600, "poppins-600-ext.woff2", EXT),
  font("Hind Siliguri", 400, "hind-400.woff2", "U+0980-09FF,U+200C-200D")
])).join("\n");

// How many bullets each job keeps on paper; the site has the full lists.
const KEEP = { "Lecturer": 3, "Co-Founder; Chairman of the Executive Committee": 3, "Operations Consultant": 3, "Operations Associate": 4, "Assistant Sales Manager": 3, "Project Executive, Sales (Affiliation)": 2, "Affiliate Coordinator & Sales Advisor": 3 };
const link = (url, html) => url ? `<a href="${esc(url)}">${html}</a>` : html;
const item = ({ title, dates, sub, points = [], url }) =>
  `<div class="it"><div class="row"><b>${link(url, esc(title))}</b><span>${esc(dates)}</span></div>${sub ? `<div class="sub">${esc(sub)}</div>` : ""}${points.length ? `<ul>${points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}</div>`;
const sec = (t, html, cls = "") => `<section class="${cls}"><h2>${t}</h2>${html}</section>`;
const num = s => (s.dec ? s.n.toFixed(s.dec) : s.n.toLocaleString("en-US")) + s.suffix;

const [college, school] = education.slice(-2);
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Md. Shariful Islam, CV</title><style>
${fonts}
@page{size:A4;margin:10mm 12mm 10mm}
*{box-sizing:border-box}
body{margin:0;font:400 8pt/1.4 Poppins,"Hind Siliguri",sans-serif;color:#1f1830;-webkit-print-color-adjust:exact}
a{color:inherit;text-decoration:none}
header{display:flex;justify-content:space-between;gap:20px;padding-bottom:8px;border-bottom:2px solid #3a1677}
h1{margin:0;font-size:19pt;line-height:1.15;font-weight:700}h1 i{font-style:normal;color:#6b34c9}
header>div:first-child{flex:1}header p{margin:4px 0 0;font-weight:500;color:#4a3d66}
.con{text-align:right;color:#5a4f70;white-space:nowrap}.con a{color:#4b1fa3}
.stats{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin:10px 0 2px}
.stats div{background:#f1ecfb;border-radius:6px;padding:6px 5px;text-align:center;font-size:6.9pt;line-height:1.35;color:#5a4f70}
.stats b{display:block;font-size:11.5pt;color:#3a1677;font-weight:700}
h2{margin:9px 0 4px;padding-bottom:3px;border-bottom:1px solid #ddd3f0;font-size:9pt;letter-spacing:.1em;text-transform:uppercase;color:#3a1677;font-weight:700;break-after:avoid}
h2::before{content:"";display:inline-block;width:6px;height:6px;margin:0 6px 1px 0;border-radius:50%;background:#f4b63f}
p{margin:0 0 4px}
.it{margin-bottom:4px;break-inside:avoid}.row{display:flex;justify-content:space-between;gap:12px}.row b{font-weight:600}.row span{color:#6b6180;white-space:nowrap}
.sub{color:#5b27b8}
ul{margin:2px 0 0;padding-left:14px}li{margin-bottom:1px}li::marker{color:#6b34c9}
.two{columns:2;column-gap:22px}.two .it{font-size:7.6pt;margin-bottom:3.5px}
.lines p b{font-weight:600}
</style></head><body>
<header><div><h1>Md. Shariful <i>Islam</i></h1>
<p>Lecturer, Department of Information Technology &amp; Management, Daffodil International University<br>Operations professional, climate policy researcher, co-founder of Odommo '19</p></div>
<div class="con">${esc(profile.location)}<br><a href="mailto:${profile.email}">${profile.email}</a><br><a href="https://www.sharifulislam.me/">www.sharifulislam.me</a><br><a href="${profile.links[0].url}">linkedin.com/in/sharif-link</a></div></header>
<div class="stats">${stats.map(s => `<div><b>${num(s)}</b>${esc(s.label)}</div>`).join("")}</div>
${sec("Profile", [about[0], about[2]].map(p => `<p>${esc(plain(p))}</p>`).join(""))}
${sec("Education", education.slice(0, -2).map(e => item({ title: e.school, url: e.url, dates: e.dates, sub: join(e.degree, e.grade), points: e.points.slice(0, e.story === "diu" ? 3 : 1) })).join("")
  + item({ title: "Higher Secondary (GPA 5.00) and Secondary (GPA 5.00) Certificates, Science", dates: `${college.dates}, ${school.dates}`, sub: `${college.school}; ${school.school}` }))}
${sec("Experience", experience.map(e => item({ title: join(e.role, e.org), url: e.url, dates: e.dates, sub: join(e.type, e.place), points: e.points.slice(0, KEEP[e.role] ?? 5) })).join(""))}
${sec("International programmes", journeys.map(j => item({ title: j.title, url: `https://www.sharifulislam.me/story.html?s=${j.slug}`, dates: j.year, sub: join(j.city, j.country) + ". " + j.host + (/fully funded/i.test(j.text) ? ". " + j.text.match(/Fully funded[^.]*(?:\.S\.[^.]*)?/)[0] : "") })).join("")
  + `<p><b>Online:</b> ${esc(virtualPrograms.join("; "))}</p>`)}
${sec("Research and writing", research.map(r => item({ title: r.title, url: r.url, dates: r.year, sub: join(r.kind, r.ongoing ? "" : r.venue) })).join(""))}
${sec("Honours and awards", `<div class="two">${honors.map(h => item({ title: h.title, dates: h.year, sub: h.by + (h.note ? ". " + h.note : "") })).join("")}</div>`)}
${sec("Volunteering", `<div class="two">${volunteering.map(v => item({ title: v.role, dates: v.dates, sub: v.org })).join("")}</div>`)}
${sec("Certifications", `<p>${esc([...certs.map(c => `${c.t} (${c.by}, ${c.d})`), ...otherCerts].join("; "))}</p>`)}
${sec("Skills and languages", `<div class="lines">${skills.map(s => `<p><b>${esc(s.g)}:</b> ${esc(s.s.join(", "))}</p>`).join("")}<p><b>Languages:</b> ${esc(languages.map(l => `${l.l} (${l.v})`).join(", "))}</p></div>`)}
</body></html>`;

if (/ · /.test(html)) throw new Error("The CV must not use dot separators");
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
console.log("cv: wrote", out);
