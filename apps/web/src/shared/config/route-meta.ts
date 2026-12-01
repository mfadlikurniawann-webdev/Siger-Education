/** Judul tab untuk satu rute, dibaca RootLayout dari match terdalam yang punya judul. */
export function pageTitle(title: string): { handle: { title: string } } {
  return { handle: { title } }
}

export function documentTitle(title?: string): string {
  return title
    ? `${title} | Siger Education`
    : 'Siger Education | Konsultan studi luar negeri dari Lampung'
}
