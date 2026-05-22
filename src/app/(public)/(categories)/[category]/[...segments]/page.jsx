import { notFound } from 'next/navigation'
import { getCategories, getCategoryBySlug, getCities, getCityBySlug } from 'src/lib/api/layout'
import {
  buildCategoryAndCityMetadata,
  buildCategorySubCategoryMetadata,
  buildSubCategoryAndCityMetadata,
} from 'src/lib/seo/metadata'
import {
  buildCategoryAndCityJsonLd,
  buildSubCategoryAndCityJsonLd,
} from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'

export async function generateMetadata({ params }) {
  const { category, segments } = params
  const categoryData = await getCategoryBySlug(category)
  if (!categoryData) return {}

  // /coiffure/tunis
  if (segments.length === 1) {
    const cityData = await getCityBySlug(segments[0])
    if (cityData) return buildCategoryAndCityMetadata(categoryData, cityData)
    return buildCategorySubCategoryMetadata(categoryData, segments[0])
  }

  // /coiffure/coiffure-homme/tunis
  if (segments.length === 2) {
    const cityData = await getCityBySlug(segments[1])
    if (!cityData) return {}
    return buildSubCategoryAndCityMetadata(categoryData, segments[0], cityData)
  }

  return {}
}

export async function generateStaticParams() {
  const [categories, cities] = await Promise.all([
    getCategories(),
    getCities(),
  ])

  const params = []

  // /coiffure/tunis
  categories.forEach((cat) => {
    cities.forEach((city) => {
      params.push({ category: cat.slug, segments: [city.slug] })
    })
  })

  // subcategory combinations added here later

  return params
}

export default async function CategorySegmentsPage({ params }) {
  const { category, segments } = params

  const categoryData = await getCategoryBySlug(category)
  if (!categoryData) notFound()

  // /coiffure/tunis
  if (segments.length === 1) {
    const cityData = await getCityBySlug(segments[0])

    if (cityData) {
      return (
        <>
          <JsonLd data={buildCategoryAndCityJsonLd(categoryData, cityData)} />
          <div>Category + City: {categoryData.name} in {cityData.name}</div>
        </>
      )
    }

    return (
      <>
        <JsonLd data={buildCategoryAndCityJsonLd(categoryData, { name: segments[0], slug: segments[0] })} />
        <div>Subcategory Hub: {categoryData.name} / {segments[0]}</div>
      </>
    )
  }

  // /coiffure/coiffure-homme/tunis
  if (segments.length === 2) {
    const cityData = await getCityBySlug(segments[1])
    if (!cityData) notFound()

    return (
      <>
        <JsonLd data={buildSubCategoryAndCityJsonLd(categoryData, segments[0], cityData)} />
        <div>Subcategory + City: {categoryData.name} / {segments[0]} in {cityData.name}</div>
      </>
    )
  }

  notFound()
}