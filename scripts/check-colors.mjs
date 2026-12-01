// Menolak kelas palet mentah Tailwind di src, sebab warna hanya boleh lewat token semantik.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const PALETTE =
  /\b(?:bg|text|border|ring|from|via|to|fill|stroke|outline|decoration|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/
const HEX_CLASS = /\b(?:bg|text|border|fill|stroke)-\[#[0-9a-fA-F]{3,8}\]/

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(tsx?|css)$/.test(name) && !p.includes(join('shared', 'styles'))) out.push(p)
  }
  return out
}

const problems = []
for (const file of ['apps/web/src', 'packages/ui/src'].flatMap((d) => walk(d))) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (PALETTE.test(line) || HEX_CLASS.test(line))
        problems.push(`${file}:${i + 1}  ${line.trim()}`)
    })
}

if (problems.length) {
  console.error('check-colors: pakai token semantik, bukan palet mentah:\n' + problems.join('\n'))
  process.exit(1)
}
