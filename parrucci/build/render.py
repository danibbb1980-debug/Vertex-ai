import html, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from services import SERVICES
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE=os.environ.get("SITE","https://parrucci-rascunho.vercel.app")
TRINKS="https://www.trinks.com/parrucci-hair-beauty"
WA="https://wa.me/5535984552020?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es."
IG="https://www.instagram.com/aleparruccicachos/"
MAPS="https://maps.app.goo.gl/hKX2KJyirSRxndD17"
e=html.escape
def price_html(p):
    if p.startswith("a partir de "):
        return f'<span class="svc__from">a partir de</span><span class="svc__price">{e(p[12:])}</span>'
    return f'<span class="svc__price">{e(p)}</span>'
tabs=[];panels=[]
for i,(slug,label,items) in enumerate(SERVICES):
    sel=i==0
    tabs.append(f'          <button class="tab" role="tab" id="tab-{slug}" aria-controls="painel-{slug}" aria-selected="{"true" if sel else "false"}" tabindex="{0 if sel else -1}">{e(label)}<span class="tab__n" aria-hidden="true">{len(items)}</span></button>')
    rows=[]
    for name,desc,dur,price in items:
        d=f'\n              <p class="svc__desc">{e(desc)}</p>' if desc else ''
        rows.append(f'''          <li class="svc">
            <div class="svc__main">
              <h3 class="svc__name">{e(name)}</h3>{d}
            </div>
            <p class="svc__meta">{price_html(price)}<span class="svc__dur">{e(dur)}</span></p>
            <a class="svc__book" href="{TRINKS}" target="_blank" rel="noopener" aria-label="Agendar {e(name)} no Trinks">Agendar</a>
          </li>''')
    hid='' if sel else ' hidden'
    panels.append(f'''        <div class="tabs__panel" role="tabpanel" id="painel-{slug}" aria-labelledby="tab-{slug}" tabindex="0"{hid}>
          <ul class="svc-list">
{chr(10).join(rows)}
          </ul>
        </div>''')
G=[("cachos-mechas","Cachos com mechas iluminadas","Cliente de costas com cachos longos e mechas douradas","tall"),
   ("cachos-acobreados","Cachos acobreados","Cliente sorrindo de perfil, de óculos, com cachos curtos em tom acobreado",""),
   ("penteado-cacheado","Penteado com cachos","Penteado preso no alto com cachos longos soltos, visto de perfil",""),
   ("ondas-iluminadas","Ondas com iluminado","Cabelo longo com ondas modeladas e mechas claras, visto de costas","tall"),
   ("moreno-iluminado","Moreno iluminado","Cabelo longo e liso, castanho com reflexos dourados, visto de costas",""),
   ("cachos-definidos","Finalização de cachos","Cachos longos e definidos em tom castanho claro, vistos de costas","")]
gal=[]
for f,cap,alt,cls in G:
    c=f' class="grid__item grid__item--{cls}"' if cls else ' class="grid__item"'
    gal.append(f'''        <li{c}>
          <figure>
            <img src="assets/img/{f}-640.webp" srcset="assets/img/{f}-640.webp 640w, assets/img/{f}-1100.webp 1100w" sizes="(min-width: 900px) 30vw, 46vw" width="640" height="799" loading="lazy" alt="{e(alt)}">
            <figcaption>{e(cap)}</figcaption>
          </figure>
        </li>''')
s=open(os.path.join(ROOT,'build/template.html')).read()
for k,v in {"TABS":"\n".join(tabs),"PANELS":"\n".join(panels),"GALLERY":"\n".join(gal),"SITE":SITE,"TRINKS":TRINKS,"WA":WA,"IG":IG,"MAPS":MAPS}.items():
    s=s.replace("{{"+k+"}}",v)
assert "{{" not in s
open(os.path.join(ROOT,'index.html'),'w').write(s)
print("ok", len(s))
