import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

mkdirSync('public', { recursive: true })

function iconSvg(size) {
  const r = Math.round(size * 0.22)
  const fontSize = Math.round(size * 0.58)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${r}" fill="#ff7a59"/>
  <text x="50%" y="56%" font-size="${fontSize}" text-anchor="middle" dominant-baseline="middle">🦉</text>
</svg>`
}

const targets = [
  { name: 'pwa-192.png', size: 192 },
  { name: 'pwa-512.png', size: 512 },
  { name: 'pwa-maskable-512.png', size: 512, maskablePadding: true },
  { name: 'apple-touch-icon.png', size: 180 },
]

for (const t of targets) {
  const size = t.size
  const svg = t.maskablePadding
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <rect width="${size}" height="${size}" fill="#ff7a59"/>
        <text x="50%" y="56%" font-size="${Math.round(size * 0.42)}" text-anchor="middle" dominant-baseline="middle">🦉</text>
      </svg>`
    : iconSvg(size)
  await sharp(Buffer.from(svg)).png().toFile(`public/${t.name}`)
  console.log(`wrote public/${t.name}`)
}
