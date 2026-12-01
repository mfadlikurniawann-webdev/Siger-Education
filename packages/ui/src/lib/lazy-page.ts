import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/** Memuat satu halaman dari barrel fiturnya secara dinamis, jadi tiap fitur jadi chunk sendiri. */
export function lazyPage<M extends object, K extends keyof M>(
  load: () => Promise<M>,
  name: K,
): M[K] extends ComponentType<infer P> ? LazyExoticComponent<ComponentType<P>> : never {
  return lazy(async () => ({ default: (await load())[name] as ComponentType })) as never
}
