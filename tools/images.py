#!/usr/bin/env python3
"""Small WebP copies of the site photos, and their sizes.

Run after adding or changing a photo:  python3 tools/images.py
Every photo named in data.js, stories.js, odommo-archive.js, app.js, story.js or content/*.json gets
  public/t/<path>.webp   at most 640 px wide, for cards
  public/s/<path>.webp   at most 400 px wide, for gallery tiles
  public/c/<path>.webp   at most 1280 px wide, only for the wide covers of the detail pages
and its full size goes into content/dims.json. The lightbox still opens the original in public/img.
"""
import glob, json, os, re
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageOps

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
os.chdir(ROOT)
REF = re.compile(r"img/[\w\-/.]+\.(?:jpe?g|png|webp)")


def names(paths):
    found = set()
    for p in paths:
        with open(p, encoding="utf-8") as f:
            found |= set(REF.findall(f.read()))
    return found


def small(job):
    src, out, width, quality = job
    im = ImageOps.exif_transpose(Image.open("public/" + src))
    size = im.size
    if out and not (os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime("public/" + src)):
        im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        im.save(out, "WEBP", quality=quality, method=5)
    return src, size


def target(folder, src):
    return f"public/{folder}/{os.path.splitext(src[4:])[0]}.webp"


if __name__ == "__main__":
    photos = names(["data.js", "stories.js", "odommo-archive.js", "app.js", "story.js"] + glob.glob("content/*-*.json"))
    photos = sorted(p for p in photos if os.path.exists("public/" + p) and not p.startswith(("img/logos/", "img/brand/")))
    with open("stories.js", encoding="utf-8") as f:
        covers = sorted(set(re.findall(r'cover: "(img/[^"]+)"', f.read())))
    jobs = [(p, target("t", p), 640, 74) for p in photos] + [(p, target("s", p), 400, 74) for p in photos] + [(p, target("c", p), 1280, 72) for p in covers]
    with ProcessPoolExecutor() as ex:
        done = list(ex.map(small, jobs, chunksize=4))
    keep = {j[1] for j in jobs}
    for old in sum((glob.glob(f"public/{d}/**/*.webp", recursive=True) for d in "tsc"), []):
        if old not in keep:
            os.remove(old)
    dims = {src: list(size) for src, size in done}
    with open("content/dims.json", "w") as f:
        json.dump(dims, f, separators=(",", ":"), sort_keys=True)
    total = sum(os.path.getsize(j[1]) for j in jobs[: 2 * len(photos)])
    print(f"{len(photos)} photos, {total // 1024} KB of small copies; {len(covers)} covers")
