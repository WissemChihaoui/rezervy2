import { notFound } from 'next/navigation'
import { getCities, getCityBySlug } from 'src/lib/api/layout'
import { buildSalonsMetadata } from 'src/lib/seo/metadata'
import { buildCategoryAndCityJsonLd, buildSalonsHubJsonLd } from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'

export async function generateMetadata({ params }) {
  const city = await getCityBySlug(params.region)
  if (!city) return {}
  return buildSalonsMetadata(city)
}

export async function generateStaticParams() {
  const cities = await getCities()
  return cities.map((city) => ({ region: city.slug }))
}

export default async function SalonsByRegionPage({ params }) {
  const city = await getCityBySlug(params.region)
  if (!city) notFound()

  return (
    <>
      <JsonLd data={buildSalonsHubJsonLd([city])} />
      <div>Salons in {city.name}</div>
    </>
  )
}