// app/(public)/devenir-partenaire/page.jsx
import { buildStaticPageMetadata } from 'src/lib/seo/metadata'

export const metadata = buildStaticPageMetadata(
  'devenir-partenaire',
  'Devenez partenaire Rezervy',
  'Référencez votre salon sur Rezervy et recevez des réservations en ligne. Rejoignez les 320+ établissements partenaires.'
)

export default function DevenirPartenaireePage() {
  return <div>Devenir partenaire</div>
}