import { useUi } from '@/shared/i18n/ui'

/** Layar galat terakhir; sengaja tanpa rangka situs sebab rangka itulah yang mungkin gagal. */
export function RouteErrorPage() {
  const ui = useUi()
  return (
    <div className="grid min-h-[100svh] place-items-center bg-canvas px-6 text-center">
      <div className="flex max-w-md flex-col items-center gap-5">
        <h1 className="text-3xl font-bold tracking-tight text-ink">{ui.errorTitle}</h1>
        <p className="text-base text-ink-secondary">{ui.errorBody}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="min-h-11 rounded-full bg-brand-fill px-6 text-sm font-semibold text-on-media"
        >
          {ui.reload}
        </button>
      </div>
    </div>
  )
}
