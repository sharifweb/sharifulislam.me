// Build step: downloads official organisation logos (from Wikidata "logo image", P154) and country flags
// into public/logos so the site serves them itself. Never fails the build: anything that cannot be
// fetched is simply left out of public/logos/manifest.json and the site shows the name as text instead.
import { mkdir, writeFile, readFile } from "node:fs/promises";
const OUT = new URL("../public/logos/", import.meta.url);
const UA = { "User-Agent": "sharifulislam.me build (static portfolio site)" };
const ORGS = JSON.parse(await readFile(new URL("./logos.json", import.meta.url), "utf8"));
const FLAGS = ["us", "se", "pl", "hu", "eg", "fr", "de", "at", "ch", "nl", "lu", "dk", "be", "bd", "es", "cn", "jp", "in", "ru", "my"];

async function get(url, ms = 12000) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { headers: UA, signal: c.signal, redirect: "follow" }); if (!r.ok) throw new Error(r.status); return r; }
  finally { clearTimeout(t); }
}
async function wikiLogo(title) {
  const j = await (await get("https://en.wikipedia.org/w/api.php?action=query&prop=pageprops&redirects=1&format=json&titles=" + encodeURIComponent(title))).json();
  const page = Object.values(j.query.pages)[0]; const q = page?.pageprops?.wikibase_item; if (!q) throw new Error("no item");
  const e = await (await get(`https://www.wikidata.org/wiki/Special:EntityData/${q}.json`)).json();
  const f = e.entities[q].claims.P154?.[0]?.mainsnak?.datavalue?.value; if (!f) throw new Error("no P154");
  return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=360";
}
async function run() {
  await mkdir(OUT, { recursive: true });
  const manifest = { logos: {}, flags: {} };
  await Promise.all(ORGS.map(async o => {
    try {
      const url = o.url || await wikiLogo(o.wiki);
      const r = await get(url); const ct = r.headers.get("content-type") || "";
      const ext = ct.includes("svg") ? "svg" : ct.includes("png") ? "png" : ct.includes("webp") ? "webp" : "jpg";
      const buf = Buffer.from(await r.arrayBuffer()); if (buf.length < 300) throw new Error("too small");
      await writeFile(new URL(`${o.key}.${ext}`, OUT), buf);
      manifest.logos[o.key] = `logos/${o.key}.${ext}`;
    } catch (e) { console.log(`logo ${o.key}: skipped (${e.message})`); }
  }));
  await Promise.all(FLAGS.map(async c => {
    try { const r = await get(`https://flagcdn.com/w80/${c}.png`); await writeFile(new URL(`flag-${c}.png`, OUT), Buffer.from(await r.arrayBuffer())); manifest.flags[c] = `logos/flag-${c}.png`; }
    catch (e) { console.log(`flag ${c}: skipped (${e.message})`); }
  }));
  await writeFile(new URL("manifest.json", OUT), JSON.stringify(manifest, null, 1));
  console.log(`logos: ${Object.keys(manifest.logos).length}/${ORGS.length}, flags: ${Object.keys(manifest.flags).length}/${FLAGS.length}`);
}
await Promise.race([run(), new Promise(r => setTimeout(r, 90000))]).catch(e => console.log("logo step skipped:", e.message));
