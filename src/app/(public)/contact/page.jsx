// app/(public)/contact/page.jsx
import { buildStaticPageMetadata } from 'src/lib/seo/metadata'

export const metadata = buildStaticPageMetadata(
  'contact',
  'Contactez-nous',
  'Une question ou une suggestion ? Contactez l\'équipe Rezervy.'
)

export default function ContactPage() {
  return <div>Contact</div>
}