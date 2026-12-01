# Gera as versões vetoriais da logo (texto convertido em curvas) a partir da fonte Lexend Exa.
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONT = "node_modules/@fontsource/lexend-exa/files/lexend-exa-latin-{w}-normal.woff"
PETROLEO, SALVIA = "#0E5E6F", "#9DBB8C"

def text_path(txt, weight, size, x, y, tracking=0.0):
    f = TTFont(FONT.format(w=weight)); gs = f.getGlyphSet(); cmap = f.getBestCmap()
    upm = f["head"].unitsPerEm; s = size / upm; out = []; cx = x
    for ch in txt:
        g = cmap[ord(ch)]; pen = SVGPathPen(gs)
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, cx, y)))
        out.append(pen.getCommands()); cx += gs[g].width * s + tracking * size
    return " ".join(out), cx - tracking * size

# Marca: figura em arco (pernas e tronco formando uma ponte, um braço apoiado no chão,
# o outro estendido para o alto), redesenhada em formas simples a partir do logo original.
def mark(dx=0, dy=0, k=1.0, color=SALVIA):
    def P(x, y): return f"{dx+x*k:.2f} {dy+y*k:.2f}"
    corpo = (f"M{P(2,76)} C{P(10,26)} {P(52,2)} {P(84,34)} "
             f"C{P(56,18)} {P(22,34)} {P(12,78)}Z")
    braco = (f"M{P(78,32)} C{P(94,20)} {P(108,10)} {P(124,4)} "
             f"C{P(110,14)} {P(98,26)} {P(84,40)}Z")
    return (f'<path d="{corpo}" fill="{color}"/>'
            f'<path d="{braco}" fill="{color}"/>'
            f'<circle cx="{dx+94*k:.2f}" cy="{dy+46*k:.2f}" r="{7*k:.2f}" fill="{color}"/>'
            f'<path d="M{P(80,40)} L{P(78,78)}" stroke="{color}" stroke-width="{5*k:.2f}" stroke-linecap="round" fill="none"/>')

def full(color_main=PETROLEO, color_acc=SALVIA):
    d1, w1 = text_path("MOVIMENTO", 300, 64, 0, 150, 0.04)
    d2, w2 = text_path("HUMANO", 300, 34, 2, 196, 0.12)
    d3, w3 = text_path("Pilates e Fisioterapia", 300, 18, 0, 82, 0.02)
    # descritor alinhado à direita, acima de MOVIMENTO
    d3, w3 = text_path("Pilates e Fisioterapia", 300, 18, w1 - (w3), 82, 0.02)
    W = int(w1 + 4)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 0 {W+8} 210" role="img" aria-label="Movimento Humano, Pilates e Fisioterapia">'
            f'{mark(-2, 24, 1.0, color_acc)}'
            f'<path d="{d3}" fill="{color_acc}"/><path d="{d1}" fill="{color_main}"/><path d="{d2}" fill="{color_acc}"/></svg>')

def icon(bg=True):
    inner = mark(4, 14, 0.74, SALVIA if not bg else "#FBFAF6")
    rect = '<rect width="100" height="100" rx="22" fill="#0E5E6F"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">{rect}{inner}</svg>'

open("public/logo-movimento-humano.svg", "w").write(full())
open("public/logo-movimento-humano-negativo.svg", "w").write(full("#FBFAF6", SALVIA))
open("public/favicon.svg", "w").write(icon(True))
open("public/marca.svg", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 84">{mark(2,2,1.0)}</svg>')
print("ok")

# Versão compacta para cabeçalho e rodapé: marca à esquerda, MOVIMENTO e HUMANO empilhados.
def compacto():
    d1, w1 = text_path("MOVIMENTO", 300, 30, 70, 34, 0.06)
    d2, w2 = text_path("HUMANO", 300, 15, 71, 58, 0.30)
    W = int(max(w1, w2) + 4)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 64" role="img" aria-label="Movimento Humano">'
            f'{mark(0, 6, 0.5)}<path d="{d1}" fill="{PETROLEO}"/><path d="{d2}" fill="{SALVIA}"/></svg>')
open("public/logo-compacto.svg", "w").write(compacto())
print(open("public/logo-compacto.svg").read()[:120])
