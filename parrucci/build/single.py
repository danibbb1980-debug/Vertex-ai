# Gera dist/index.html autocontido (CSS, JS, SVG e fotos embutidos) para hosts
# onde só o index.html é enviado, como o upload simples de um Worker da Cloudflare.
import base64, os, re
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
css=open(os.path.join(ROOT,'assets/css/site.css'),encoding='utf-8').read()
js=open(os.path.join(ROOT,'assets/js/site.js'),encoding='utf-8').read()
s=s.replace('<link rel="stylesheet" href="assets/css/site.css">','<style>'+css+'</style>')
s=s.replace('<script src="assets/js/site.js" defer></script>','<script>'+js+'</script>')
# preload de imagem deixa de fazer sentido
s=re.sub(r'<link rel="preload" as="image"[^>]*>\n','',s)
# srcset: fica só a versão 640
s=re.sub(r' srcset="[^"]*"','',s); s=re.sub(r' imagesrcset="[^"]*"','',s)
s=re.sub(r' sizes="[^"]*"','',s)
MIME={'svg':'image/svg+xml','webp':'image/webp','png':'image/png','jpg':'image/jpeg'}
cache={}
def data(m):
    p=m.group(1)
    if p.endswith('og.jpg'): return m.group(0)
    if p not in cache:
        b=open(os.path.join(ROOT,p),'rb').read()
        cache[p]='data:%s;base64,%s'%(MIME[p.rsplit('.',1)[1]],base64.b64encode(b).decode())
    return cache[p]
s=re.sub(r'(assets/img/[\w.-]+)',data,s)
# og:image continua absoluto
os.makedirs(os.path.join(ROOT,'dist'),exist_ok=True)
open(os.path.join(ROOT,'dist/index.html'),'w',encoding='utf-8').write(s)
left=re.findall(r'(?:src|href)="(?!https?:|data:|#|mailto)[^"]+"',s)
print('bytes',len(s.encode()),'relative refs left:',left)
