// app/(public)/faqs/page.jsx
import { buildStaticPageMetadata } from 'src/lib/seo/metadata'
import { buildFaqJsonLd } from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'
import { getHomeContent } from 'src/lib/api/home'

export const metadata = buildStaticPageMetadata(
  'faqs',
  'Questions fréquentes',
  'Tout ce que vous devez savoir sur Rezervy — réservation, annulation, partenariat et plus.'
)

export default async function FaqsPage() {
  const { faqs } = await getHomeContent()

  return (
    <>
      {faqs.length > 0 && <JsonLd data={buildFaqJsonLd(faqs)} />}
      <div>FAQs</div>
    </>
  )
}