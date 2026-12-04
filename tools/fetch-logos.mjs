// Build step: downloads organisation logos and country flags into public/logos so the site serves them
// itself. Order per organisation: a named Wikimedia Commons file, the Wikidata "logo image" (P154),
// the site's own apple-touch-icon / icon, then Google's favicon service. Requests run one at a time
// (Wikimedia rate-limits bursts). Never fails the build: anything missing is left out of the manifest
// and the site shows initials instead.
import { mkdir, writeFile, readFile } from "node:fs/promises";
const OUT = new URL("../public/logos/", import.meta.url);
const UA = { "User-Agent": "sharifulislam.me-build/1.0 (static portfolio site; https://www.sharifulislam.me)" };
const ORGS = JSON.parse(await readFile(new URL("./logos.json", import.meta.url), "utf8"));
const FLAGS = ["us", "se", "pl", "hu", "eg", "fr", "de", "at", "ch", "nl", "lu", "dk", "be", "bd", "es", "cn", "jp", "in", "ru", "my"];
const manifest = { logos: {}, flags: {} };

async function get(url, ms = 15000) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { headers: UA, signal: c.signal, redirect: "follow" }); if (!r.ok) throw new Error(r.status); return r; }
  finally { clearTimeout(t); }
}
const json = async u => (await get(u)).json();
async function commonsThumb(file, api = "https://commons.wikimedia.org/w/api.php") {
  const j = await json(`${api}?action=query&format=json&prop=imageinfo&iiprop=url&iiurlwidth=360&titles=File:${encodeURIComponent(file)}`);
  const info = Object.values(j.query.pages)[0].imageinfo; if (!info) throw new Error("no file");
  return info[0].thumburl || info[0].url;
}
async function wikidataLogo(title) {
  const j = await json("https://en.wikipedia.org/w/api.php?action=query&prop=pageprops&redirects=1&format=json&titles=" + encodeURIComponent(title));
  const q = Object.values(j.query.pages)[0]?.pageprops?.wikibase_item; if (!q) throw new Error("no item");
  const c = await json(`https://www.wikidata.org/w/api.php?action=wbgetclaims&format=json&property=P154&entity=${q}`);
  const f = c.claims?.P154?.[0]?.mainsnak?.datavalue?.value; if (!f) throw new Error("no P154");
  return commonsThumb(f);
}
async function siteIcon(site) {
  const html = await (await get(site)).text();
  const links = [...html.matchAll(/<link[^>]+>/gi)].map(m => m[0]);
  const pick = links.find(l => /apple-touch-icon/i.test(l)) || links.find(l => /rel=["'][^"']*icon[^"']*["']/i.test(l) && /sizes=["'](1[5-9]\d|[2-9]\d\d)/i.test(l));
  const href = pick && pick.match(/href=["']([^"']+)["']/i)?.[1]; if (!href) throw new Error("no icon");
  return new URL(href, site).href;
}
const gFavicon = site => `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(site)}&size=256`;

async function save(key, url) {
  const r = await get(url); const ct = r.headers.get("content-type") || "";
  if (!/image/.test(ct)) throw new Error("not an image");
  const ext = ct.includes("svg") ? "svg" : ct.includes("png") ? "png" : ct.includes("webp") ? "webp" : ct.includes("icon") ? "ico" : "jpg";
  const buf = Buffer.from(await r.arrayBuffer()); if (buf.length < 400) throw new Error("too small");
  await writeFile(new URL(`${key}.${ext}`, OUT), buf);
  manifest.logos[key] = `logos/${key}.${ext}`;
}

async function run() {
  await mkdir(OUT, { recursive: true });
  for (const c of FLAGS) {
    try { const r = await get(`https://flagcdn.com/w80/${c}.png`); await writeFile(new URL(`flag-${c}.png`, OUT), Buffer.from(await r.arrayBuffer())); manifest.flags[c] = `logos/flag-${c}.png`; }
    catch (e) { console.log(`flag ${c}: skipped (${e.message})`); }
  }
  for (const o of ORGS) {
    const tries = [];
    if (o.url) tries.push(async () => o.url);
    if (o.file) tries.push(() => commonsThumb(o.file, o.api));
    if (o.wiki) tries.push(() => wikidataLogo(o.wiki));
    if (o.site) tries.push(() => siteIcon(o.site), async () => gFavicon(o.site));
    let done = false;
    for (const t of tries) {
      try { await save(o.key, await t()); done = true; break; } catch (e) { /* next */ }
    }
    console.log(`logo ${o.key}: ${done ? manifest.logos[o.key] : "skipped"}`);
    await writeFile(new URL("manifest.json", OUT), JSON.stringify(manifest, null, 1));
  }
  await writeFile(new URL("manifest.json", OUT), JSON.stringify(manifest, null, 1));
  console.log(`logos: ${Object.keys(manifest.logos).length}/${ORGS.length}, flags: ${Object.keys(manifest.flags).length}/${FLAGS.length}`);
}
await Promise.race([run(), new Promise(r => setTimeout(r, 240000))]).catch(e => console.log("logo step stopped:", e.message));
await writeFile(new URL("manifest.json", OUT), JSON.stringify(manifest, null, 1)).catch(() => {});
process.exit(0);
