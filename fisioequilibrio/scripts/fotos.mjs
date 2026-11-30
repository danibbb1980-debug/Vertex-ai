// Gera versões otimizadas (WebP) das fotos de ./referencias/fotos e os ícones da logo.
// Toda foto colocada em ./referencias/fotos entra no manifesto src/fotos.gen.json
// e aparece no site automaticamente (galeria "O espaço").
import sharp from 'sharp'
import { readdirSync, mkdirSync, writeFileSync, existsSync, copyFileSync } from 'node:fs'
import { join, parse } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const ref = join(root, 'referencias')
const fotosDir = join(ref, 'fotos')
const out = join(root, 'public', 'fotos')
mkdirSync(out, { recursive: true })

const manifest = {}
if (existsSync(fotosDir)) {
  for (const file of readdirSync(fotosDir).sort()) {
    if (!/\.(png|jpe?g|webp)$/i.test(file)) continue
    const name = parse(file).name
    const img = sharp(join(fotosDir, file))
    const { width, height } = await img.metadata()
    for (const w of [640, 1200]) {
      await sharp(join(fotosDir, file))
        .resize({ width: Math.min(w, width) })
        .webp({ quality: 74 })
        .toFile(join(out, `${name}-${w}.webp`))
    }
    manifest[name] = { w: width, h: height }
  }
}
writeFileSync(join(root, 'src', 'fotos.gen.json'), JSON.stringify(manifest, null, 2))

// Logo vetorizada (gerada por scripts/logo-vetor.py em referencias/logo/).
// Os PNG (favicon, apple-touch) são rasterizados a partir do SVG, sempre nítidos.
const logoDir = join(ref, 'logo')
if (existsSync(join(logoDir, 'simbolo.svg'))) {
  const pub = join(root, 'public')
  copyFileSync(join(logoDir, 'simbolo.svg'), join(pub, 'logo-simbolo.svg'))
  copyFileSync(join(logoDir, 'logo-completa.svg'), join(pub, 'logo-completa.svg'))
  copyFileSync(join(logoDir, 'simbolo.svg'), join(pub, 'favicon.svg'))
  const svg = (f) => sharp(join(logoDir, f), { density: 600 })
  await svg('simbolo.svg').resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(join(pub, 'favicon-32.png'))
  await svg('logo-completa.svg').resize(180, 180).flatten({ background: '#ffffff' }).png().toFile(join(pub, 'apple-touch-icon.png'))
  await svg('logo-completa.svg').resize(512, 512).png().toFile(join(pub, 'logo-512.png'))
}

// Imagem de compartilhamento (Open Graph) a partir da fachada, se existir.
const fachada = join(fotosDir, 'fachada.png')
if (existsSync(fachada)) {
  await sharp(fachada).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 78 }).toFile(join(root, 'public', 'og.jpg'))
}
console.log('fotos:', Object.keys(manifest).join(', '))
