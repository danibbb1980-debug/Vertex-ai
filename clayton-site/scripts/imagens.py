"""Gera as imagens otimizadas (WebP/AVIF), o Open Graph e os ícones a partir de ./referencias."""
import re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "referencias"
OUT = ROOT / "public" / "img"
BRAND = ROOT / "public" / "brand"
OUT.mkdir(parents=True, exist_ok=True)
BRAND.mkdir(parents=True, exist_ok=True)

def save_set(im, name, widths, q_webp=74, q_avif=52):
    im = im.convert("RGB")
    for w in widths:
        w = min(w, im.width)  # nunca ampliar
        h = round(im.height * w / im.width)
        r = im.resize((w, h), Image.LANCZOS)
        r.save(OUT / f"{name}-{w}.webp", "WEBP", quality=q_webp, method=6)
        r.save(OUT / f"{name}-{w}.avif", "AVIF", quality=q_avif)
        print(name, w, h, (OUT / f"{name}-{w}.webp").stat().st_size // 1024, "KB")

# 1. Hero: apresentação (quadrada)
save_set(Image.open(REF / "foto-1-apresentacao.jpg"), "apresentacao", [880, 560])
# 2. Sobre: retrato de terno (já recortado acima da mão com a caneta)
save_set(Image.open(REF / "foto-2-terno.jpg"), "terno", [800, 520])
# 3. Onde e quando: escritório
save_set(Image.open(REF / "foto-3-escritorio.jpg"), "escritorio", [880, 560])
# 4. Print do Instagram (mesa): recorta só a foto, sem a interface do celular
p = Image.open(REF / "print-escritorio-mesa.png")
s = p.width / 924
mesa = p.crop((0, round(392 * s), p.width, round(1610 * s)))
save_set(mesa, "mesa", [880, 560])

# Open Graph 1200x630 a partir do banner do logo (fundo marinho)
banner = Image.open(REF / "logo-banner-marinho.png").convert("RGB")
banner = banner.crop((2, 2, banner.width - 2, 280))  # remove a borda branca do print
bg = banner.getpixel((5, 5))
og = Image.new("RGB", (1200, 630), bg)
b = banner.resize((1040, round(banner.height * 1040 / banner.width)), Image.LANCZOS)
og.paste(b, ((1200 - b.width) // 2, (630 - b.height) // 2))
og.save(BRAND / "og-image.jpg", "JPEG", quality=86, optimize=True)
print("og bg", bg)

# Logos (cópias exatas) e favicon só do escudo, recortado do SVG
for f in ["logo-clayton-dourado.svg", "logo-clayton-azul.svg"]:
    (BRAND / f).write_text((REF / f).read_text())
svg = (REF / "logo-clayton-dourado.svg").read_text()
g = re.search(r"<g .*?</g>", svg, re.S).group(0)
fav = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 10 200 200"><rect x="-6" y="10" width="200" height="200" rx="28" fill="#12233B"/>{g}</svg>'
(BRAND / "favicon.svg").write_text(fav)
gold = Image.open(REF / "logo-clayton-dourado.png").convert("RGBA")
shield = gold.crop((0, 0, round(gold.height * 0.86), gold.height))
bbox = shield.getbbox(); shield = shield.crop(bbox)
ic = Image.new("RGBA", (180, 180), (0x12, 0x23, 0x3B, 255))
sh = shield.resize((round(shield.width * 140 / shield.height), 140), Image.LANCZOS)
ic.alpha_composite(sh, ((180 - sh.width) // 2, 20))
ic.convert("RGB").save(BRAND / "apple-touch-icon.png")
ic.resize((32, 32), Image.LANCZOS).save(BRAND / "favicon-32.png")
