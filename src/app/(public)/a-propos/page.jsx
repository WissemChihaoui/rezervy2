// app/(public)/a-propos/page.jsx
import { buildStaticPageMetadata } from 'src/lib/seo/metadata'

export const metadata = buildStaticPageMetadata(
  'a-propos',
  'À propos de Rezervy',
  'Rezervy est la première plateforme tunisienne de réservation beauté en ligne.'
)

export default function AboutPage() {
  return <div>À propos</div>
}