import { PageHero } from '@siger/ui/kit/page-hero'
import { LinkButton } from '@siger/ui/kit/link-button'
import { useUi } from '@/shared/i18n/ui'

export function NotFoundPage() {
  const ui = useUi()
  return (
    <PageHero
      image="/images/photos/library-aisle.webp"
      title={ui.notFound.title}
      description={ui.notFound.body}
      actions={
        <LinkButton to="/" size="lg">
          {ui.cta.toHome}
        </LinkButton>
      }
    />
  )
}
