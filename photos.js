// Site photos: small WebP copies for cards and grids (public/t, public/s), wide covers (public/c)
// and the full-screen viewer, which opens the full photo from public/img.
// The copies and content/dims.json are made by tools/images.py.
import DIMS from "./content/dims.json";
import { $, esc } from "./common.js";

const small = (dir, p) => `${dir}/${p.slice(4).replace(/\.\w+$/, ".webp")}`;
export const thumb = p => DIMS[p] ? small("t", p) : p;
export const cover = p => DIMS[p] ? small("c", p) : p;
export const ratio = (p, cut = 0) => { const d = DIMS[p]; return d ? `${d[0]}/${Math.round(d[1] * (1 - cut))}` : ""; };

// Widths the photos are shown at, so the browser picks the 400 or the 640 px copy.
export const CARD = "(max-width: 640px) 94vw, (max-width: 960px) 47vw, 370px";
export const TILE = "(max-width: 640px) 47vw, 280px";
export function pic(p, alt, sizes, attrs = "") {
  const set = DIMS[p] ? ` srcset="${small("s", p)} 400w, ${small("t", p)} 640w" sizes="${sizes}"` : "";
  return `<img src="${thumb(p)}"${set} alt="${esc(alt)}" loading="lazy" decoding="async"${attrs}>`;
}

/* ---------- viewer: openLightbox(list, index), list = [{ img, c }] ---------- */
let list = [], at = 0, opener = null;
const load = src => { const i = new Image(); i.src = src; return i; };
function show() {
  const it = list[at]; if (!it) return;
  const img = $("#lbImg"), [w, h] = DIMS[it.img] || [1280, 960];
  img.style.setProperty("--w", w); img.style.setProperty("--h", h);
  img.alt = it.c || ""; img.src = thumb(it.img); // the small copy shows at once, then the full photo replaces it
  const full = load(it.img);
  full.decode().then(() => { if (list[at] === it) img.src = it.img; }, () => {});
  $("#lbCap").innerHTML = `${esc(it.c || "")}${list.length > 1 ? `<small>${at + 1} / ${list.length}</small>` : ""}`;
  if (list.length > 1) load(thumb(list[(at + 1) % list.length].img));
}
function hide() {
  const lb = $("#lightbox"); if (lb.hidden) return;
  lb.hidden = true; document.body.style.overflow = ""; $("#lbImg").removeAttribute("src");
  opener?.focus({ preventScroll: true }); opener = null;
}
export function openLightbox(items, i) {
  list = items; at = i; opener = document.activeElement;
  const lb = $("#lightbox");
  lb.hidden = false; lb.classList.toggle("single", items.length < 2);
  document.body.style.overflow = "hidden"; show(); $("#lbClose").focus();
  history.pushState({ photo: true }, ""); // so the phone's back button closes the photo, not the page
}
export function initLightbox() {
  const lb = $("#lightbox"); if (!lb) return;
  const close = () => { if (history.state?.photo) history.back(); else hide(); };
  const step = d => { at = (at + d + list.length) % list.length; show(); };
  addEventListener("popstate", hide);
  if (history.state?.photo) history.replaceState(null, ""); // page reloaded while a photo was open
  $("#lbClose").onclick = close;
  $("#lbPrev").onclick = () => step(-1);
  $("#lbNext").onclick = () => step(1);
  lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "FIGURE") close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") { // keep the keyboard inside the viewer
      const b = [...lb.querySelectorAll("button")].filter(x => x.offsetWidth), n = b.indexOf(document.activeElement);
      e.preventDefault(); b[(n + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus();
    }
  });
  let x0 = null;
  lb.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  lb.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
}
