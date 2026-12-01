import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'
export type Lang = 'id' | 'en'

export const LANGS: readonly { key: Lang; label: string; html: string }[] = [
  { key: 'id', label: 'ID', html: 'id' },
  { key: 'en', label: 'EN', html: 'en' },
]

const THEME_KEY = 'siger-theme'
const LANG_KEY = 'siger-lang'

function readLang(): Lang {
  if (typeof window === 'undefined') return 'id'
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  const stored = fromUrl ?? window.localStorage.getItem(LANG_KEY)
  return stored === 'en' ? 'en' : 'id'
}

function readTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  return window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
}

const state = { theme: readTheme(), lang: readLang() }
const listeners = new Set<() => void>()

function applyToDocument() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.toggle('dark', state.theme === 'dark')
  root.lang = LANGS.find((l) => l.key === state.lang)?.html ?? 'id'
}
applyToDocument()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function emit() {
  applyToDocument()
  listeners.forEach((l) => l())
}

export function setTheme(theme: Theme) {
  state.theme = theme
  window.localStorage.setItem(THEME_KEY, theme)
  emit()
}

export function setLang(lang: Lang) {
  state.lang = lang
  window.localStorage.setItem(LANG_KEY, lang)
  emit()
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    subscribe,
    () => state.theme,
    () => 'light' as Theme,
  )
}

export function useLang(): Lang {
  return useSyncExternalStore(
    subscribe,
    () => state.lang,
    () => 'id' as Lang,
  )
}

/** Memilih isi kamus sesuai bahasa aktif; bahasa Indonesia menjadi cadangan. */
export function useT<T>(dict: { id: T; en: T }): T {
  return dict[useLang()] ?? dict.id
}
