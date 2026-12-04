"""Gera o logo vetorial (texto convertido em curvas com Bellefair)."""
import math, sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
font=TTFont(os.path.join(ROOT,"node_modules/@fontsource/bellefair/files/bellefair-latin-400-normal.woff"))
gs=font.getGlyphSet(); cmap=font.getBestCmap(); upm=font["head"].unitsPerEm

def text_path(txt, size, tracking_em, cx, baseline):
    s=size/upm; track=tracking_em*size
    widths=[]
    for ch in txt:
        g=cmap.get(ord(ch)); widths.append(gs[g].width*s if g else size*0.3)
    total=sum(widths)+track*(len(txt)-1)
    x=cx-total/2; d=[]
    for ch,w in zip(txt,widths):
        g=cmap.get(ord(ch))
        if g and ch!=" ":
            pen=SVGPathPen(gs)
            tp=TransformPen(pen,(s,0,0,-s,x,baseline))
            gs[g].draw(tp); d.append(pen.getCommands())
        x+=w+track
    return " ".join(d), total

def emblem(cx, cy, r, sw):
    """Pluma dentro de um círculo aberto no topo. Retorna (arc_path, feather_paths)."""
    gap=13  # graus de cada lado do topo
    a1=math.radians(-90+gap); a2=math.radians(-90-gap)
    x1,y1=cx+r*math.cos(a1),cy+r*math.sin(a1)
    x2,y2=cx+r*math.cos(a2),cy+r*math.sin(a2)
    arc=f"M{x1:.2f} {y1:.2f} A{r} {r} 0 1 1 {x2:.2f} {y2:.2f}"
    top=cy-r*1.08; bot=cy+r*0.78
    stem=f"M{cx:.2f} {bot:.2f} L{cx:.2f} {top:.2f}"
    leaves=[]
    n=8
    for i in range(n):
        t=i/(n-1)
        y=bot-r*0.42-(bot-r*0.42-(top+r*0.2))*t
        L=r*(0.46-0.28*t)   # comprimento do folíolo
        ang=math.radians(48+10*t)
        for sgn in (-1,1):
            ex=cx+sgn*L*math.sin(ang); ey=y-L*math.cos(ang)
            # folha amendoada: duas curvas
            mx=(cx+ex)/2; my=(y+ey)/2
            nx=-(ey-y); ny=(ex-cx); ln=math.hypot(nx,ny); nx/=ln; ny/=ln
            k=L*0.2
            leaves.append(f"M{cx:.2f} {y:.2f} Q{mx+nx*k:.2f} {my+ny*k:.2f} {ex:.2f} {ey:.2f} Q{mx-nx*k:.2f} {my-ny*k:.2f} {cx:.2f} {y:.2f}Z")
    tip=f"M{cx:.2f} {top-r*0.06:.2f} Q{cx+r*0.07:.2f} {top+r*0.12:.2f} {cx:.2f} {top+r*0.3:.2f} Q{cx-r*0.07:.2f} {top+r*0.12:.2f} {cx:.2f} {top-r*0.06:.2f}Z"
    return arc, stem, " ".join(leaves)+" "+tip

def full_logo(color, bg=None):
    W,H=900,420
    arc,stem,leaves=emblem(450,92,62,2.2)
    name,nw=text_path("ARLETE COSTA BARBOSA",48,0.2,450,262)
    adv,aw=text_path("ADVOGADA",20,0.55,450,332)
    gapL=450-aw/2-18; gapR=450+aw/2+18
    rule_w=(gapL-(450-nw/2))*0.82
    bgr=f'<rect width="{W}" height="{H}" fill="{bg}"/>' if bg else ""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Arlete Costa Barbosa, Advogada">{bgr}
<g fill="none" stroke="{color}" stroke-width="2.4" stroke-linecap="round"><path d="{arc}"/><path d="{stem}" stroke-width="2"/>
<path d="M{gapL-rule_w:.1f} 325 H{gapL:.1f} M{gapR:.1f} 325 H{gapR+rule_w:.1f}" stroke-width="1.6"/></g>
<g fill="{color}"><path d="{leaves}"/><path d="{name}"/><path d="{adv}"/></g></svg>'''

def mark(color, bg=None, size=64):
    arc,stem,leaves=emblem(32,34,25,1.6)
    bgr=f'<rect width="64" height="64" rx="12" fill="{bg}"/>' if bg else ""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{bgr}<g fill="none" stroke="{color}" stroke-width="2.2" stroke-linecap="round"><path d="{arc}"/><path d="{stem}" stroke-width="1.6"/></g><path fill="{color}" d="{leaves}"/></svg>'''

out=sys.argv[1]
GOLD="#C9A24B"; NAVY="#1D2E51"
open(f"{out}/logo-arlete-dourado.svg","w").write(full_logo(GOLD))
open(f"{out}/logo-arlete-azul.svg","w").write(full_logo(NAVY))
open(f"{out}/logo-arlete-dourado-fundo.svg","w").write(full_logo(GOLD,NAVY))
open(f"{out}/marca-pluma.svg","w").write(mark(GOLD))
open(f"{out}/favicon.svg","w").write(mark(GOLD,NAVY))
# caminhos da pluma isolada para uso no React
arc,stem,leaves=emblem(32,34,25,1.6)
import json; open(os.path.join(ROOT,"src/emblem.ts"),"w").write("// Gerado por scripts/make_logo.py (pluma dentro do círculo aberto)\nexport const EMBLEM = "+json.dumps({"arc":arc,"stem":stem,"leaves":leaves})+" as const;\n")
print("ok")
