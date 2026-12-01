// Menolak em dash dan titik tengah di copy, sebab keduanya dilarang di gaya tulisan situs ini.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const BANNED = [
  ['—', 'em dash'],
  ['·', 'titik tengah'],
  ['•', 'bullet'],
]

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.tsx?$/.test(name)) out.push(p)
  }
  return out
}

const problems = []
for (const file of ['apps/web/src', 'packages/ui/src'].flatMap((d) => walk(d))) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      for (const [ch, label] of BANNED) {
        if (line.includes(ch)) problems.push(`${file}:${i + 1}  ${label}`)
      }
    })
}

if (problems.length) {
  console.error('check-prose: karakter terlarang di copy:\n' + problems.join('\n'))
  process.exit(1)
}
