// Site-wide visual effects: scroll progress, constellation backgrounds, 3D tilt cards, heading reveals.
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Floating star network on a canvas inside `host`; dots drift, link up and reach for the cursor.
export function constellation(host, canvas, { density = 14000, gold = true } = {}) {
  if (!host || !canvas || still()) return;
  const ctx = canvas.getContext("2d"); let W, H, pts = [], mouse = { x: -999, y: -999 }, on = false;
  const size = () => { const d = devicePixelRatio || 1; W = host.clientWidth; H = host.clientHeight; canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    pts = Array.from({ length: Math.min(140, Math.round(W * H / density)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.4 + .4 })); };
  size(); addEventListener("resize", size);
  host.addEventListener("pointermove", e => { const r = host.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  host.addEventListener("pointerleave", () => { mouse = { x: -999, y: -999 }; });
  new IntersectionObserver(([en]) => { const was = on; on = en.isIntersecting; if (on && !was) requestAnimationFrame(draw); }).observe(host);
  function draw() {
    if (!on) return;
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (dm < 140 && dm > 0) { p.x += (p.x - mouse.x) / dm * .6; p.y += (p.y - mouse.y) / dm * .6; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = "rgba(214,196,255,.7)"; ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 110) { ctx.strokeStyle = `rgba(180,140,255,${(1 - d / 110) * .28})`; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    if (gold) for (const p of pts) { const d = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (d < 170) { ctx.strokeStyle = `rgba(244,182,63,${(1 - d / 170) * .5})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); } }
    requestAnimationFrame(draw);
  }
}

// Add aurora + stars + cursor spotlight behind any dark section.
export function darkSectionFx(sel = ".sec.navy") {
  document.querySelectorAll(sel).forEach(sec => {
    if (sec.querySelector(".sec-fx")) return;
    sec.classList.add("has-fx");
    sec.insertAdjacentHTML("afterbegin", `<div class="sec-fx" aria-hidden="true"><i class="aur a1"></i><i class="aur a2"></i><canvas></canvas><div class="spot"></div></div>`);
    sec.addEventListener("pointermove", e => { const r = sec.getBoundingClientRect(); sec.style.setProperty("--mx", e.clientX - r.left + "px"); sec.style.setProperty("--my", e.clientY - r.top + "px"); });
    constellation(sec, sec.querySelector(".sec-fx canvas"), { density: 20000 });
  });
}

// Thin gradient bar showing how far down the page you are; also feeds the back-to-top ring.
export function scrollProgress() {
  const bar = document.createElement("div"); bar.className = "scroll-prog"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
  const upd = () => { const h = document.documentElement, p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); bar.style.transform = `scaleX(${p})`; document.documentElement.style.setProperty("--sp", (p * 100).toFixed(1)); };
  addEventListener("scroll", upd, { passive: true }); upd();
}

// 3D tilt with a moving light glare for photo cards.
export function tilt(sel = ".hl, .jr, .prog, .cert, .yr") {
  if (still() || matchMedia("(hover: none)").matches) return;
  document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(sel); if (!el) return;
    if (!el.querySelector(":scope > .glare")) { el.insertAdjacentHTML("beforeend", '<span class="glare" aria-hidden="true"></span>'); el.classList.add("tiltable"); }
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", ((.5 - y) * 8).toFixed(2) + "deg"); el.style.setProperty("--ry", ((x - .5) * 10).toFixed(2) + "deg");
    el.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
  });
  document.addEventListener("pointerout", e => { const el = e.target.closest && e.target.closest(sel); if (el && !el.contains(e.relatedTarget)) { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); } });
}

// Section headings draw an underline and fade up when they come into view.
export function headingReveal() {
  const hs = document.querySelectorAll(".sec-head");
  if (!("IntersectionObserver" in window)) { hs.forEach(h => h.classList.add("seen")); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("seen"); io.unobserve(en.target); } }), { threshold: .4 });
  hs.forEach(h => { h.classList.add("hr"); io.observe(h); });
}

// "View" cursor: a small gold disc that follows the pointer over photographs.
export function viewCursor(sel = ".ph, .yr, .jr, .hl, .prog, .cert") {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const c = document.createElement("div"); c.className = "view-cursor"; c.textContent = "View"; document.body.appendChild(c);
  let on = false;
  addEventListener("pointermove", e => {
    const t = e.target.closest && e.target.closest(sel);
    c.style.setProperty("--x", e.clientX + "px"); c.style.setProperty("--y", e.clientY + "px");
    if (!!t !== on) { on = !!t; c.classList.toggle("on", on); document.body.classList.toggle("has-view-cursor", on); }
  }, { passive: true });
}


// Spotlight cards: a soft glow and a lit border follow the cursor inside each card.
export function spotlight(sel = ".card, .explore a, .hl, .iam > *, .jr, .prog, .cert, .yr") {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const seen = new WeakSet();
  const arm = el => {
    if (seen.has(el)) return; seen.add(el);
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    const s = document.createElement("i"); s.className = "cspot"; s.setAttribute("aria-hidden", "true"); el.appendChild(s);
  };
  document.addEventListener("pointerover", e => { const el = e.target.closest && e.target.closest(sel); if (el) arm(el); }, { passive: true });
  document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(sel); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", e.clientX - r.left + "px"); el.style.setProperty("--sy", e.clientY - r.top + "px");
  }, { passive: true });
}

// Magnetic buttons: the button leans a few pixels toward the cursor.
export function magnetic(sel = ".btn, .social a, .sk-all") {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(sel); if (!el) return;
    const r = el.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
    el.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 8).toFixed(1)}px`;
    if (!el._mag) { el._mag = 1; el.addEventListener("pointerleave", () => { el.style.translate = ""; }); }
  }, { passive: true });
}

// Count-up for any number list (e.g. the Odommo figures) when it scrolls into view.
export function countUp(sel = "#odStats b") {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const b = e.target, m = b.textContent.trim().match(/^([\d,]+)(\+?)$/); if (!m) return;
    const n = +m[1].replace(/,/g, ""); if (!m[1].includes(",") && n >= 1900 && n <= 2100) return;
    const t0 = performance.now(), d = 1200;
    const f = t => { const p = Math.min(1, (t - t0) / d); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + m[2]; if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }), { threshold: .6 });
  document.querySelectorAll(sel).forEach(b => io.observe(b));
}

export function initFx() { scrollProgress(); tilt(); headingReveal(); darkSectionFx(); spotlight(); magnetic(); countUp(); }
