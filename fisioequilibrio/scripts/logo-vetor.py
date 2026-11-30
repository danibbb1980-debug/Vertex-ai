"""Reconstrói a logo da FisioEquilíbrio em SVG a partir do recorte do Instagram.

- Símbolo (figura dourada e arco azul): traçado em curvas (potrace) sobre a imagem
  ampliada, separado por cor, com gradientes próximos aos do original.
- Textos ("Fisio", "Equilíbrio", "MOVIMENTO É VIDA."): recompostos em Lato,
  convertidos em contornos, nas posições medidas no original.

Uso: python3 scripts/logo-vetor.py  (requer opencv-python-headless, numpy, potracer, fonttools, brotli)
Saída: referencias/logo/{logo-completa,simbolo}.svg
"""
import os
import cv2
import numpy as np
import potrace
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(RAIZ, 'referencias', 'logo-fisioequilibrio-referencia.png')
OUT = os.path.join(RAIZ, 'referencias', 'logo')
FONTES = os.path.join(RAIZ, 'node_modules', '@fontsource', 'lato', 'files')
os.makedirs(OUT, exist_ok=True)

K = 6  # fator de ampliação para o traçado
im = cv2.imread(SRC, cv2.IMREAD_UNCHANGED)
alpha = im[:, :, 3]
bgr = im[:, :, :3]
h0, w0 = alpha.shape
big = cv2.resize(bgr, (w0 * K, h0 * K), interpolation=cv2.INTER_CUBIC)
bigA = cv2.resize(alpha, (w0 * K, h0 * K), interpolation=cv2.INTER_CUBIC)
hsv = cv2.cvtColor(big, cv2.COLOR_BGR2HSV).astype(int)
H, S, V = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]
dentro = bigA > 200

# Linha de corte entre textos e símbolo (medida no original, em px de 770)
TOPO_SIMBOLO = 186 * K
BASE_SIMBOLO = 610 * K


def mascara(cond, blur=7, close=9):
    m = (cond & dentro).astype(np.uint8) * 255
    m[:TOPO_SIMBOLO] = 0
    m[BASE_SIMBOLO:] = 0
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (close, close)))
    m = cv2.GaussianBlur(m, (0, 0), blur)
    return m > 127


# Branco/claro = fundo. Dourado: matiz baixa; azul: matiz 85-120 (inclui o azul-marinho escuro).
ouro = mascara((H <= 34) & (S > 45) & (V > 60))
azul = mascara((H >= 82) & (H <= 122) & (S > 40))


def tracar(m):
    bm = potrace.Bitmap(~m)  # potracer traça os pixels falsos
    plist = bm.trace(turdsize=60, turnpolicy=potrace.POTRACE_TURNPOLICY_MINORITY, alphamax=1.0, opticurve=True, opttolerance=0.3)
    partes = []
    f = lambda p: f'{p.x / K:.2f} {p.y / K:.2f}'
    for curve in plist:
        partes.append(f'M{f(curve.start_point)}')
        for seg in curve.segments:
            if seg.is_corner:
                partes.append(f'L{f(seg.c)}L{f(seg.end_point)}')
            else:
                partes.append(f'C{f(seg.c1)} {f(seg.c2)} {f(seg.end_point)}')
        partes.append('Z')
    return ''.join(partes)


d_ouro = tracar(ouro)
d_azul = tracar(azul)

# ---------- Textos em Lato ----------
fontes = {w: TTFont(os.path.join(FONTES, f'lato-latin-{w}-normal.woff2')) for w in (400, 700)}


def texto_path(txt, peso, x, baseline, cap_px, largura=None):
    """Contorno do texto em Lato com altura de maiúscula cap_px; espaçamento ajustado à largura medida."""
    f = fontes[peso]
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    upm = f['head'].unitsPerEm
    cap = getattr(f['OS/2'], 'sCapHeight', 0) or 1433
    esc = cap_px / cap
    nomes = [cmap[ord(c)] for c in txt]
    avancos = [gs[n].width for n in nomes]
    natural = sum(avancos) * esc
    extra = 0.0
    if largura and len(txt) > 1:
        # a largura medida vai da borda esquerda da 1a à borda direita da última letra; aproximação pelo avanço
        extra = (largura - natural) / (len(txt) - 1)
    pen = SVGPathPen(gs)
    cx = x
    for n, adv in zip(nomes, avancos):
        tp = TransformPen(pen, (esc, 0, 0, -esc, cx, baseline))
        gs[n].draw(tp)
        cx += adv * esc + extra
    return pen.getCommands(), upm


def medir(cond, y0, y1):
    m = (cond & dentro)
    m[: y0 * K] = 0
    m[y1 * K:] = 0
    ys, xs = np.nonzero(m)
    return xs.min() / K, xs.max() / K, ys.min() / K, ys.max() / K


verde = (H >= 38) & (H <= 70) & (S > 45)
teal = (H >= 85) & (H <= 110) & (S > 45)


def linhas_cheias(cond, y0, y1, frac=0.35):
    """Limites verticais das linhas com muita tinta (ignora acentos e descendentes finos)."""
    m = (cond & dentro)[y0 * K:y1 * K]
    cont = m.sum(1)
    ys = np.nonzero(cont > cont.max() * frac)[0]
    return (ys.min() + y0 * K) / K, (ys.max() + y0 * K) / K


def largura_natural(txt, peso):
    f = fontes[peso]; gs = f.getGlyphSet(); cmap = f.getBestCmap()
    return sum(gs[cmap[ord(c)]].width for c in txt), f['OS/2'].sCapHeight


# Marca: "Fisio" + "Equilíbrio" com espaçamento natural da fonte, escala pela largura total medida.
mx0, mx1, _, _ = medir((verde | teal).copy(), 110, 186)
fy0, fy1 = linhas_cheias(verde, 110, 180)
base = fy1 + 0.5
adv_total, capU = largura_natural('FisioEquilíbrio', 700)
esc_marca = (mx1 - mx0) / (adv_total * 0.985)
cap = capU * esc_marca
adv_fisio, _ = largura_natural('Fisio', 700)
x0m = mx0 - cap * 0.06
d_fisio, _ = texto_path('Fisio', 700, x0m, base, cap)
d_equi, _ = texto_path('Equilíbrio', 700, x0m + adv_fisio * esc_marca, base, cap)

# Lema: altura de maiúscula pelas linhas cheias (sem o acento do É), espaçamento distribuído até a largura medida.
tx0, tx1, _, _ = medir(verde.copy(), 630, 680)
ty0, ty1 = linhas_cheias(verde, 630, 680, 0.2)
tcap = ty1 - ty0 + 0.5
d_lema, _ = texto_path('MOVIMENTO É VIDA.', 700, tx0 - tcap * 0.06, ty1 + 0.5, tcap, (tx1 - tx0) * 0.99)

GRAD = '''
  <defs>
    <linearGradient id="fe-ouro" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFE896"/>
      <stop offset="0.35" stop-color="#F1C23F"/>
      <stop offset="0.7" stop-color="#CB9420"/>
      <stop offset="1" stop-color="#8E6116"/>
    </linearGradient>
    <linearGradient id="fe-azul" x1="0" y1="0" x2="1" y2="0.6">
      <stop offset="0" stop-color="#5BC0DC"/>
      <stop offset="0.45" stop-color="#2289B4"/>
      <stop offset="1" stop-color="#123E5E"/>
    </linearGradient>
  </defs>'''

# Símbolo: recorte justo
sx0, sy0, sx1, sy1 = 170, 186, 620, 610
simbolo = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{sx0} {sy0} {sx1 - sx0} {sy1 - sy0}" role="img" aria-label="Símbolo da FisioEquilíbrio">{GRAD}
  <path fill="url(#fe-azul)" d="{d_azul}"/>
  <path fill="url(#fe-ouro)" d="{d_ouro}"/>
</svg>
'''
completa = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 770 770" role="img" aria-label="FisioEquilíbrio. Movimento é vida.">{GRAD}
  <circle cx="385" cy="384" r="383" fill="#ffffff"/>
  <path fill="#6CB24F" d="{d_fisio}"/>
  <path fill="#1FAED3" d="{d_equi}"/>
  <path fill="url(#fe-azul)" d="{d_azul}"/>
  <path fill="url(#fe-ouro)" d="{d_ouro}"/>
  <path fill="#5E8F4E" d="{d_lema}"/>
</svg>
'''
open(os.path.join(OUT, 'simbolo.svg'), 'w').write(simbolo)
open(os.path.join(OUT, 'logo-completa.svg'), 'w').write(completa)
print('ok', 'cap', round(cap, 1), 'lema cap', round(tcap, 1))
