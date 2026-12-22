"""App icons + the 1200x630 share image, from the brand mark and a real photo.

Dev-time tool (needs Pillow); outputs are committed to public/.
    python3 scripts/generate-icons.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
NAVY, NAVY_D, GOLD, IVORY = (22, 24, 58), (12, 13, 34), (201, 162, 75), (250, 246, 238)
mark = Image.open(PUB / "alqaira-mark.png").convert("RGBA")
word = Image.open(PUB / "alqaira-wordmark.png").convert("RGBA")


def icon(size, fill=0.72, radius=0.0):
    im = Image.new("RGBA", (size, size), NAVY + (255,))
    m = mark.copy()
    m.thumbnail((int(size * fill * mark.width / mark.height), int(size * fill)), Image.LANCZOS)
    im.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    if radius:
        mask = Image.new("L", (size, size), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), int(size * radius), fill=255)
        im.putalpha(mask)
    return im


icon(512, radius=0.18).save(PUB / "icon-512.png", optimize=True)
icon(192, radius=0.18).save(PUB / "icon-192.png", optimize=True)
icon(512, fill=0.56).save(PUB / "icon-maskable.png", optimize=True)  # mark inside the 80% safe zone
icon(180).convert("RGB").save(PUB / "apple-touch-icon.png", optimize=True)

# ── Share image ──
W, H = 1200, 630
og = Image.new("RGB", (W, H), NAVY_D)
photo = ImageOps.exif_transpose(Image.open(PUB / "site" / "hero-mannequins.jpg")).convert("RGB")
pw = 500
ph = int(photo.height * pw / photo.width)
photo = photo.resize((pw, ph), Image.LANCZOS).crop((0, 0, pw, H))
og.paste(photo, (W - pw, 0))
d = ImageDraw.Draw(og)
m = mark.copy(); m.thumbnail((70, 94), Image.LANCZOS)
og.paste(m, (64, 60), m)
w = word.copy(); w.thumbnail((250, 50), Image.LANCZOS)
og.paste(w, (150, 82), w)

serif = "/System/Library/Fonts/Supplemental/Bodoni 72.ttc"
sans = "/System/Library/Fonts/Avenir Next.ttc"
f_h = ImageFont.truetype(serif, 66, index=0)
f_s = ImageFont.truetype(sans, 24, index=5)
f_e = ImageFont.truetype(sans, 17, index=2)
d.text((64, 200), "WHOLESALE · BHIWANDI, MAHARASHTRA", font=f_e, fill=GOLD, spacing=4)
y = 236
for line in ["Jubbas & thobes,", "by the size-set pack."]:
    d.text((64, y), line, font=f_h, fill=IVORY); y += 74
d.text((64, y + 22), "Saudi · Moroccan · Omani satin · Kids embroidered", font=f_s, fill=(250, 246, 238, 200))
d.text((64, y + 58), "Ready stock · GST invoice · Order on WhatsApp", font=f_s, fill=(200, 200, 215))
d.rectangle((64, 560, 64 + 48, 563), fill=GOLD)
d.text((64, 574), "alqaira.com  ·  +91 761 809 4118", font=f_e, fill=(200, 200, 215))
og.save(PUB / "og.jpg", quality=86, optimize=True, progressive=True)
print("icons + og.jpg written")
