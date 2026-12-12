"""Build portfolio portrait variants from the original photo.

The subject's pixels (face, hair, clothing) are never warped, retouched or
regenerated. Only the background is rebuilt, a faint blue rim light is added
along the subject's right-hand edge, and a light global colour grade is applied.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

src_path, mask_path, out_dir = sys.argv[1], sys.argv[2], sys.argv[3]
rng = np.random.default_rng(7)

photo = np.asarray(Image.open(src_path).convert("RGB")).astype(np.float32) / 255
mask_img = Image.open(mask_path).convert("L")
H, W = photo.shape[:2]


def soft(m_img, r):
    return np.asarray(m_img.filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255


alpha = soft(mask_img, 1.2)[..., None]


def background(w, h, subject_cx, subject_top, wide=False):
    """Cinematic navy backdrop: left key-light falloff, blue glow behind the head."""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx, ny = xx / w, yy / h
    base_dark = np.array([0.045, 0.068, 0.110])
    base_light = np.array([0.125, 0.160, 0.215])
    # horizontal key-light falloff (brighter on the left, like the original)
    t = np.clip(1.0 - nx * 1.15, 0, 1)[..., None] ** 1.6
    bg = base_dark + (base_light - base_dark) * t
    # blue halo behind head/shoulders
    d = np.sqrt(((xx - subject_cx) / (w * 0.42)) ** 2 + ((yy - subject_top - h * 0.18) / (h * 0.5)) ** 2)
    halo = np.exp(-(d ** 2) * 1.6)[..., None]
    bg = bg + halo * np.array([0.020, 0.055, 0.120])
    if wide:
        # soft out-of-focus architectural panels (vertical light strips)
        strips = np.zeros((h, w), np.float32)
        for cx, width, k in [(0.08, 0.018, 0.55), (0.17, 0.010, 0.35), (0.30, 0.022, 0.45), (0.41, 0.008, 0.25)]:
            strips += k * np.exp(-((nx - cx) / width) ** 2) * np.clip(1.2 - ny, 0, 1)
        strips_img = Image.fromarray((np.clip(strips, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(w * 0.012))
        strips = np.asarray(strips_img).astype(np.float32)[..., None] / 255
        bg = bg + strips * np.array([0.040, 0.075, 0.130])
        # floor-ish darkening toward the bottom
        bg = bg * (1 - 0.35 * np.clip(ny - 0.6, 0, 1)[..., None] * 2.5)
    # vignette
    v = np.sqrt((nx - 0.5) ** 2 + (ny - 0.45) ** 2)
    bg = bg * (1 - 0.45 * np.clip(v - 0.25, 0, 1)[..., None] * 1.6)
    # film grain to match the photo
    bg = bg + rng.normal(0, 0.006, bg.shape).astype(np.float32)
    return np.clip(bg, 0, 1)


def rim_light(a2d):
    """Thin cool light on the subject's right-hand silhouette (camera right)."""
    m = Image.fromarray((a2d * 255).astype(np.uint8))
    eroded = np.asarray(m.filter(ImageFilter.MinFilter(9))).astype(np.float32) / 255
    band = np.clip(a2d - eroded, 0, 1)
    band = np.asarray(Image.fromarray((band * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32) / 255
    xx = np.linspace(0, 1, a2d.shape[1])[None, :]
    side = np.clip((xx - 0.45) / 0.35, 0, 1)  # right side only
    yy = np.linspace(0, 1, a2d.shape[0])[:, None]
    upper = np.clip(1.15 - yy, 0, 1)  # strongest around head and shoulders
    return (band * side * upper * a2d)[..., None]


def grade(img):
    """Gentle contrast and cool shadows. No skin smoothing."""
    lum = img.mean(-1, keepdims=True)
    img = (img - 0.5) * 1.04 + 0.5
    shadows = np.clip(0.35 - lum, 0, 0.35) / 0.35
    img = img + shadows * np.array([-0.006, 0.0, 0.012])
    return np.clip(img, 0, 1)


def compose(canvas_w, canvas_h, scale, offset_x, offset_y, wide=False):
    """Place the (optionally scaled) subject on a new canvas. Subject stays bottom-anchored."""
    sw, sh = int(W * scale), int(H * scale)
    sub = np.asarray(Image.fromarray((photo * 255).astype(np.uint8)).resize((sw, sh), Image.LANCZOS)).astype(np.float32) / 255
    a = np.asarray(Image.fromarray((alpha[..., 0] * 255).astype(np.uint8)).resize((sw, sh), Image.LANCZOS)).astype(np.float32) / 255

    rim = rim_light(a)
    sub = np.clip(sub + rim * np.array([0.18, 0.36, 0.62]) * 0.55, 0, 1)

    bg = background(canvas_w, canvas_h, offset_x + sw * 0.5, offset_y + 47 * scale, wide)
    out = bg.copy()
    x0, y0 = offset_x, offset_y
    xs0, ys0 = max(0, -x0), max(0, -y0)
    xe, ye = min(canvas_w, x0 + sw), min(canvas_h, y0 + sh)
    region = (slice(max(0, y0), ye), slice(max(0, x0), xe))
    s_region = (slice(ys0, ys0 + (ye - max(0, y0))), slice(xs0, xs0 + (xe - max(0, x0))))
    a_r = a[s_region][..., None]
    out[region] = sub[s_region] * a_r + out[region] * (1 - a_r)
    return grade(out)


def save(arr, name, size=None, quality=88):
    img = Image.fromarray((arr * 255).astype(np.uint8))
    if size:
        img = img.resize(size, Image.LANCZOS)
    img.save(f"{out_dir}/{name}.webp", quality=quality, method=6)
    img.save(f"{out_dir}/{name}.jpg", quality=90, optimize=True, progressive=True)
    print(name, img.size)


# 1) Hero portrait, 4:5, extra headroom for responsive cropping
hero_w, hero_h = 1140, 1425
hero = compose(hero_w, hero_h, 1.0, -57, hero_h - H)
save(hero, "portrait-hero", (960, 1200))

# 2) Profile photo, square, tighter on the face
sq = compose(1254, 1254, 1.0, 0, 0)
profile = sq[0:1040, 107:107 + 1040]
save(profile, "portrait-profile", (800, 800))

# 3) Wide executive portrait for About, 16:10, subject on the right third
wide_w, wide_h = 1920, 1200
scale = 0.9
wide = compose(wide_w, wide_h, scale, -8, wide_h - int(H * scale), wide=True)
save(wide, "portrait-wide", (1920, 1200), quality=85)

# 4) Open Graph image source (1200x630) built from the wide variant
og = Image.fromarray((wide * 255).astype(np.uint8)).resize((1200, 750), Image.LANCZOS).crop((0, 60, 1200, 690))
og.save(f"{out_dir}/og-portrait.jpg", quality=88)
print("og", og.size)
