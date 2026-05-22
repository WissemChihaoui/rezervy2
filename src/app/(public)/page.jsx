// app/(public)/page.jsx

import { getHomeContent } from 'src/lib/api/home'
import { getCategories, getCities } from 'src/lib/api/layout'
import { buildHomeMetadata } from 'src/lib/seo/metadata'
import {
  buildWebSiteJsonLd,
  buildOrganizationJsonLd,
  buildFaqJsonLd,
  buildHomeAggregateRatingJsonLd,
  buildHomeTestimonialsJsonLd,
} from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'

export const metadata = buildHomeMetadata()

export default async function HomePage() {
  const [{ stats, faqs, testimonials }, categories, cities] = await Promise.all([
    getHomeContent(),
    getCategories(),
    getCities(),
  ])

  const schemas = [
    buildWebSiteJsonLd(),
    buildOrganizationJsonLd(),
    faqs.length > 0 && buildFaqJsonLd(faqs),
    stats.length > 0 && buildHomeAggregateRatingJsonLd(stats),
    testimonials.length > 0 && buildHomeTestimonialsJsonLd(testimonials),
  ].filter(Boolean)

  return (
    <>
      <JsonLd data={schemas} />
      {/* your home section component */}
      <div>
        <code><pre>{JSON.stringify({ stats, faqs, testimonials, categories, cities }, null, 2)}</pre></code>
      </div>
    </>
  )
}