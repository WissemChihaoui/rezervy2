import { notFound } from 'next/navigation'
import { getAllSalonSlugs, getSalonBySlug } from 'src/lib/api/salons'
import { buildSalonDetailMetadata } from 'src/lib/seo/metadata'
import { buildSalonDetailJsonLd } from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'

export async function generateMetadata({ params }) {
  const salon = await getSalonBySlug(params.slug)
  if (!salon) return {}
  return buildSalonDetailMetadata(salon)
}

export async function generateStaticParams() {
  const salons = await getAllSalonSlugs()
  return salons.map((s) => ({ slug: s.slug }))
}

export default async function SalonDetailPage({ params }) {
  const salon = await getSalonBySlug(params.slug)
  if (!salon) notFound()

  return (
    <>
      <JsonLd data={buildSalonDetailJsonLd(salon)} />
      <div>Salon: {salon.name}</div>
    </>
  )
}