import { buildSalonsHubMetadata } from 'src/lib/seo/metadata'
import { buildSalonsHubJsonLd } from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'
import { getCities } from 'src/lib/api/layout'

export const metadata = buildSalonsHubMetadata()

export default async function SalonsPage() {
  const cities = await getCities()

  return (
    <>
      <JsonLd data={buildSalonsHubJsonLd(cities)} />
      <div>Salons hub — 24 cities</div>
    </>
  )
}