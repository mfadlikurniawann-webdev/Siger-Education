import { Fragment } from 'react'
import { RevealWords } from './reveal'

type Part = { text: string; highlight: boolean; space: boolean; start: number }

/** Memecah judul: baris dipisah \n, kata sorotan dibungkus *...*; spasi asli antarbagian dipertahankan. */
function parseTitle(title: string): Part[][] {
  let count = 0
  return title.split('\n').map((line) => {
    const raw = line.split('*')
    return raw.flatMap((chunk, i) => {
      const text = chunk.trim()
      if (!text) return []
      const space = i > 0 && (/\s$/.test(raw[i - 1]) || /^\s/.test(chunk))
      const part = { text, highlight: i % 2 === 1, space, start: count }
      count += text.split(' ').length
      return [part]
    })
  })
}

/** Isi judul hero: tiap baris naik per kata, kata sorotan memakai warna aksen di atas media. */
export function HeroTitle({ title }: { title: string }) {
  return parseTitle(title).map((parts, l) => (
    <span key={l} className="block">
      {parts.map((p, i) => (
        <Fragment key={i}>
          {p.space && i > 0 ? ' ' : null}
          <RevealWords
            text={p.text}
            startIndex={p.start}
            shine
            className={p.highlight ? 'text-on-media-accent' : undefined}
          />
        </Fragment>
      ))}
    </span>
  ))
}
