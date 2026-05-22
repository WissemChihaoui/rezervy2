// app/(public)/(categories)/[category]/page.jsx

import { notFound } from 'next/navigation'
import { getCategoryBySlug, getCategories, getCities } from 'src/lib/api/layout'
import { buildCategoryMetadata } from 'src/lib/seo/metadata'
import { buildCategoryJsonLd } from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'

export async function generateMetadata({ params }) {
  const category = await getCategoryBySlug(params.category)
  if (!category) return {}
  return buildCategoryMetadata(category)
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map(cat => ({ category: cat.slug }))
}

export default async function CategoryPage({ params }) {
  const [category, cities] = await Promise.all([
    getCategoryBySlug(params.category),
    getCities(),
  ])

  if (!category) notFound()

  const schemas = [
    buildCategoryJsonLd(category, cities),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      {/* your category section component */}
      <div>
        <h1>{category.name} en Tunisie</h1>
        <pre>{JSON.stringify({ category, cities }, null, 2)}</pre>
      </div>
    </>
  )
}