// Gera versões otimizadas (WebP) das fotos de ./referencias/fotos e os ícones da logo.
// Toda foto colocada em ./referencias/fotos entra no manifesto src/fotos.gen.json
// e aparece no site automaticamente (galeria "O espaço").
import sharp from 'sharp'
import { readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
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

// Logo: somente reduzida, sem recorte nem redesenho.
const logo = join(ref, 'logo-fisioequilibrio-referencia.png')
if (existsSync(logo)) {
  const pub = join(root, 'public')
  await sharp(logo).resize(96).png().toFile(join(pub, 'logo-96.png'))
  await sharp(logo).resize(192).png().toFile(join(pub, 'logo-192.png'))
  await sharp(logo).resize(32).png().toFile(join(pub, 'favicon-32.png'))
  await sharp(logo).resize(180).flatten({ background: '#ffffff' }).png().toFile(join(pub, 'apple-touch-icon.png'))
}

// Imagem de compartilhamento (Open Graph) a partir da fachada, se existir.
const fachada = join(fotosDir, 'fachada.png')
if (existsSync(fachada)) {
  await sharp(fachada).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 78 }).toFile(join(root, 'public', 'og.jpg'))
}
console.log('fotos:', Object.keys(manifest).join(', '))
