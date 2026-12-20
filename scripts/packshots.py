"""Compose QezPes tee packshots: cut out generated blank garments and apply
real embroidery (official logo + motifs extracted from close-up photos)."""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

GEN = sys.argv[1]      # dir with <color>-front.png / <color>-back.png
IMG = sys.argv[2]      # repo public/img (source photos + logo)
OUT = sys.argv[3]      # output dir

CW, CH = 1000, 1250    # output canvas (4:5)


def cutout(path):
    im = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    lum = im.mean(-1)
    sm = ndimage.gaussian_filter(im, (1.2, 1.2, 0))
    grad = np.zeros(lum.shape, np.float32)
    for c in range(3):
        gx = ndimage.sobel(sm[..., c], 1); gy = ndimage.sobel(sm[..., c], 0)
        grad = np.maximum(grad, np.hypot(gx, gy) / 8)
    border = np.concatenate([im[:8].reshape(-1, 3), im[-8:].reshape(-1, 3),
                             im[:, :8].reshape(-1, 3), im[:, -8:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    smooth = (grad < GRAD_T) & (lum > bg.mean() - 70)
    lab, n = ndimage.label(smooth)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bgmask = np.isin(lab, list(edge))
    # grow bg into thin edge band only where colour is still bg-like
    near = np.sqrt(((im - bg) ** 2).sum(-1)) < 10
    bgmask = bgmask | (ndimage.binary_dilation(bgmask, iterations=2) & near)
    mask = ~bgmask
    lab2, n2 = ndimage.label(mask)
    if n2 > 1:
        sizes = ndimage.sum(mask, lab2, range(1, n2 + 1))
        mask = lab2 == (np.argmax(sizes) + 1)
    mask = ndimage.binary_fill_holes(mask)
    mask = ndimage.binary_opening(mask, iterations=2)
    core = ndimage.binary_erosion(mask, iterations=25)
    gm = np.median(im[core], axis=0)
    thr = max(20.0, 0.35 * float(np.sqrt(((gm - bg) ** 2).sum())))
    like = (np.sqrt(((ndimage.uniform_filter(im, (5, 5, 1)) - gm) ** 2).sum(-1)) < thr * 1.3) & mask
    rows = np.arange(mask.shape[0])[:, None]
    lowest = np.where(like.any(0), (like * rows).max(0), -1)
    mask &= rows <= (lowest[None, :] + 1)
    mask = ndimage.binary_opening(mask, iterations=1)
    lab3, n3 = ndimage.label(mask)
    if n3 > 1:
        sizes = ndimage.sum(mask, lab3, range(1, n3 + 1))
        mask = lab3 == (np.argmax(sizes) + 1)
    alpha = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))
    rgba = Image.fromarray(im.astype(np.uint8)).convert("RGBA")
    rgba.putalpha(alpha)
    return rgba.crop(rgba.getbbox())


GRAD_T = 1.2


def place_on_canvas(g):
    # garment width → 88% of canvas; vertically centred, a bit high
    s = (CW * 0.88) / g.width
    if g.height * s > CH * 0.9:
        s = (CH * 0.9) / g.height
    g = g.resize((round(g.width * s), round(g.height * s)), Image.LANCZOS)
    c = Image.new("RGBA", (CW, CH), (0, 0, 0, 0))
    x = (CW - g.width) // 2
    y = (CH - g.height) // 2
    c.alpha_composite(g, (x, y))
    return c, (x, y, g.width, g.height)


def collar_top(canvas, box):
    """y of the top of the garment at the centre column (back of neck/collar)."""
    a = np.asarray(canvas.split()[3])
    col = a[:, CW // 2]
    ys = np.nonzero(col > 128)[0]
    return ys[0]


def extract(src, box, angle=0.0, thr=(18, 60), keep=None, erase=()):
    """Pull embroidery out of a photo crop: alpha from distance to fabric colour."""
    im = Image.open(f"{IMG}/{src}").convert("RGB").crop(box)
    a = np.asarray(im).astype(np.float32)
    # local fabric colour via heavy blur of a median-filtered copy
    small = im.resize((max(1, im.width // 8), max(1, im.height // 8)))
    k = max(9, int(min(small.size) * 0.45)) | 1
    med = ndimage.median_filter(np.asarray(small).astype(np.float32), size=(k, k, 1), mode="nearest")
    bgc = np.asarray(Image.fromarray(med.astype(np.uint8)).resize(im.size, Image.BILINEAR)).astype(np.float32)
    dist = np.sqrt(((a - bgc) ** 2).sum(-1))
    if keep is not None:
        dist = dist * keep(a, bgc)
    al = np.clip((dist - thr[0]) / (thr[1] - thr[0]), 0, 1)
    strong = dist > thr[1]
    lab, n = ndimage.label(dist > thr[0])
    keepl = np.unique(lab[strong]); keepl = keepl[keepl > 0]
    comp = np.isin(lab, keepl)
    al = al * ndimage.binary_dilation(comp, iterations=1)
    for (ex0, ey0, ex1, ey1) in erase:  # crop-relative boxes to blank out
        al[ey0:ey1, ex0:ex1] = 0
    al = ndimage.gaussian_filter(al, 0.6)
    out = np.dstack([a, al * 255]).astype(np.uint8)
    img = Image.fromarray(out, "RGBA")
    if angle:
        img = img.rotate(angle, resample=Image.BICUBIC, expand=True)
    return img.crop(img.getbbox())


def recolor(emb, rgb):
    a = np.asarray(emb).astype(np.float32)
    lum = a[..., :3].mean(-1, keepdims=True)
    lum = lum / max(1, np.percentile(lum[a[..., 3] > 128], 80)) if (a[..., 3] > 128).any() else 1
    col = np.array(rgb, np.float32)[None, None, :] * np.clip(0.75 + 0.25 * lum, 0.6, 1.15)
    return Image.fromarray(np.dstack([np.clip(col, 0, 255), a[..., 3:]]).astype(np.uint8), "RGBA")


def logo(rgb, width, mirror=False):
    lg = Image.open(f"{IMG}/logo.png").convert("RGBA")
    a = np.asarray(lg).astype(np.float32)
    col = np.zeros_like(a)
    col[..., :3] = rgb
    col[..., 3] = a[..., 3]
    lg = Image.fromarray(col.astype(np.uint8), "RGBA")
    lg = lg.resize((width, round(lg.height * width / lg.width)), Image.LANCZOS)
    # slight softness so it reads as thread, not vector
    return lg.filter(ImageFilter.GaussianBlur(0.5))


def apply(canvas, emb, cx, cy):
    """Composite emb centred at (cx, cy), shaded by the garment's folds."""
    g = np.asarray(canvas).astype(np.float32)
    x0, y0 = int(cx - emb.width / 2), int(cy - emb.height / 2)
    reg = g[y0:y0 + emb.height, x0:x0 + emb.width, :3]
    lum = reg.mean(-1)
    shade = lum / max(1.0, ndimage.gaussian_filter(lum, 40).mean())
    shade = np.clip(shade, 0.7, 1.25) ** 0.7
    e = np.asarray(emb).astype(np.float32)
    e[..., :3] = np.clip(e[..., :3] * shade[..., None], 0, 255)
    # tiny drop shadow → raised-thread feel
    sh = Image.fromarray(e[..., 3].astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6))
    sh = np.asarray(sh).astype(np.float32) / 255 * 0.28
    out = g.copy()
    r = out[y0 + 1:y0 + 1 + emb.height, x0 + 1:x0 + 1 + emb.width, :3]
    r *= (1 - sh[:r.shape[0], :r.shape[1], None])
    ea = e[..., 3:] / 255
    out[y0:y0 + emb.height, x0:x0 + emb.width, :3] = out[y0:y0 + emb.height, x0:x0 + emb.width, :3] * (1 - ea) + e[..., :3] * ea
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGBA")


RED = (200, 34, 42)
WHITE = (246, 242, 236)
PINK = (238, 120, 160)
WINE = (122, 24, 38)

# --- motifs from close-ups -------------------------------------------------
cherry_motif = extract("tee-cherry-1.jpg", (500, 560, 975, 1150), angle=-5, thr=(60, 100), erase=((370, 520, 475, 590), (446, 0, 475, 590)))
selflove_motif = recolor(extract("tee-selflove-2.jpg", (470, 600, 900, 1180), thr=(22, 50)), (236, 104, 150))
strong_motif = extract("tee-strong-2.jpg", (100, 160, 1290, 980), angle=-7, thr=(60, 100))
def whiten(img, lo=120, span=60, white=(246, 242, 240), boost=1.4, satmax=None):
    a = np.asarray(img).astype(np.float32)
    lum = a[..., :3].mean(-1)
    w = np.clip((lum - lo) / span, 0, 1)
    if satmax is not None:
        sat = (a[..., :3].max(-1) - a[..., :3].min(-1)) / np.maximum(a[..., :3].max(-1), 1)
        w = w * (sat < satmax)
    w = w[..., None]
    a[..., :3] = a[..., :3] * (1 - w) + np.array(white) * w * (0.86 + 0.14 * (lum[..., None] / 255))
    a[..., 3] = np.where(w[..., 0] > 0.5, np.minimum(255, a[..., 3] * boost), a[..., 3])
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA")


cherry_motif = whiten(cherry_motif, lo=170, span=50, satmax=0.38)

_sa = np.asarray(strong_motif).astype(np.float32)
_lum = _sa[..., :3].mean(-1)
_w = np.clip((_lum - 120) / 60, 0, 1)[..., None]
_sa[..., :3] = _sa[..., :3] * (1 - _w) + np.array([244, 243, 247]) * _w * (0.85 + 0.15 * (_lum[..., None] / 255))
_sa[..., 3] = np.where(_lum > 120, np.minimum(255, _sa[..., 3] * 1.4), _sa[..., 3])
strong_motif = Image.fromarray(np.clip(_sa, 0, 255).astype(np.uint8), "RGBA")
qezkes_motif = extract("valentine-qezkes-2.jpg", (360, 600, 900, 760), angle=-3, thr=(30, 80))
qezkes_wine = recolor(qezkes_motif, WINE)


def build(color, front_emb=None, back_emb=None, name=None):
    name = name or color
    for side, emb in (("front", front_emb), ("back", back_emb)):
        g = cutout(f"{GEN}/{color}-{side}.png")
        c, (x, y, w, h) = place_on_canvas(g)
        top = collar_top(c, (x, y, w, h))
        if emb is not None:
            kind, img = emb
            if kind == "chest":
                c = apply(c, img, CW / 2, top + h * 0.21)
            elif kind == "chestlow":
                c = apply(c, img, CW / 2, top + h * 0.29)
            elif kind == "leftchest":
                c = apply(c, img, CW / 2 + w * 0.13, top + h * 0.26)
            elif kind == "big":
                c = apply(c, img, CW / 2, top + h * 0.31)
            elif kind == "neck":
                c = apply(c, img, CW / 2, top + h * 0.085)
        c.save(f"{OUT}/{name}-{side}.webp", "WEBP", quality=88, method=6)
        c.convert("RGB")  # noqa


def sized(img, width):
    return img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)


SIG = 150  # signature wordmark width on the 1000px canvas
for col, ink in [("gentle", RED), ("brave", RED), ("blush", WHITE), ("brownie", WHITE),
                 ("noir", WHITE), ("navy", WHITE), ("radiant", WHITE)]:
    build(col, ("chest", logo(ink, SIG)), None, name=f"signature-{col}")

build("cherry", ("leftchest", sized(cherry_motif, 165)), ("neck", logo(RED, 120)), name="cherry-cherry")
build("ivory", ("chestlow", sized(selflove_motif, 185)), ("neck", logo(PINK, 120)), name="selflove-ivory")
build("brave", ("big", sized(strong_motif, 470)), None, name="strong-stone")
build("wine", ("chest", sized(qezkes_motif, 250)), None, name="qezkes-wine")
build("ivory", ("chest", sized(qezkes_wine, 250)), None, name="qezkes-ivory")
print("done")
