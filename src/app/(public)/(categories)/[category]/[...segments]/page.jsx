// app/(public)/(categories)/[category]/[...segments]/page.jsx

import { notFound } from 'next/navigation'
import { getCategoryBySlug, getCategories, getCities, getCityBySlug } from 'src/lib/api/layout'
import { getSalonsByCategoryAndCity, getSalonsByCategoryAndSubCategoryAndCity } from 'src/lib/api/salons'
import {
  buildCategoryAndCityMetadata,
  buildSubCategoryAndCityMetadata,
  buildCategorySubCategoryMetadata,
} from 'src/lib/seo/metadata'
import {
  buildCategoryAndCityJsonLd,
  buildSubCategoryAndCityJsonLd,
  buildCategoryJsonLd,
} from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'

// ----------------------------------------------------------------------

export async function generateMetadata({ params }) {
  const { category, segments } = params
  const categoryData = await getCategoryBySlug(category)
  if (!categoryData) return {}

  // /coiffure/tunis
  if (segments.length === 1) {
    const cityData = await getCityBySlug(segments[0])
    if (cityData) return buildCategoryAndCityMetadata(categoryData, cityData)
    // /coiffure/coiffure-homme — subcategory hub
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

// ----------------------------------------------------------------------

export async function generateStaticParams() {
  const [categories, cities] = await Promise.all([
    getCategories(),
    getCities(),
  ])

  const params = []

  // /coiffure/tunis
  categories.forEach(cat => {
    cities.forEach(city => {
      params.push({ category: cat.slug, segments: [city.slug] })
    })
  })

  // subcategory hub pages — /coiffure/coiffure-homme
  // add when you have subcategories from backend

  return params
}

// ----------------------------------------------------------------------

export default async function CategorySegmentsPage({ params }) {
  const { category, segments } = params

  const categoryData = await getCategoryBySlug(category)
  if (!categoryData) notFound()

  // ---- /coiffure/tunis OR /coiffure/coiffure-homme ----
  if (segments.length === 1) {
    const cityData = await getCityBySlug(segments[0])

    // /coiffure/tunis — category + city with salon list
    if (cityData) {
      const { salons, pagination } = await getSalonsByCategoryAndCity(category, segments[0])

      const schemas = buildCategoryAndCityJsonLd(categoryData, cityData, salons)

      return (
        <>
          <JsonLd data={schemas} />
          <div>
            <h1>{categoryData.name} à {cityData.name}</h1>
            <p>{pagination.total} établissements trouvés</p>
            <pre>{JSON.stringify({ salons, pagination }, null, 2)}</pre>
          </div>
        </>
      )
    }

    // /coiffure/coiffure-homme — subcategory hub, show city cards
    // reuses category cities layout, no salon fetch needed
    const cities = await getCities()
    const schemas = buildCategoryJsonLd(categoryData, cities)

    return (
      <>
        <JsonLd data={schemas} />
        <div>
          <h1>{segments[0].replace(/-/g, ' ')} — {categoryData.name} en Tunisie</h1>
          <pre>{JSON.stringify({ categoryData, subCategory: segments[0], cities }, null, 2)}</pre>
        </div>
      </>
    )
  }

  // ---- /coiffure/coiffure-homme/tunis ----
  if (segments.length === 2) {
    const [subCategorySlug, citySlug] = segments
    const cityData = await getCityBySlug(citySlug)
    if (!cityData) notFound()

    const { salons, pagination } = await getSalonsByCategoryAndSubCategoryAndCity(
      category,
      subCategorySlug,
      citySlug
    )

    const schemas = buildSubCategoryAndCityJsonLd(categoryData, subCategorySlug, cityData, salons)

    return (
      <>
        <JsonLd data={schemas} />
        <div>
          <h1>{subCategorySlug.replace(/-/g, ' ')} à {cityData.name}</h1>
          <p>{pagination.total} établissements trouvés</p>
          <pre>{JSON.stringify({ salons, pagination }, null, 2)}</pre>
        </div>
      </>
    )
  }

  notFound()
}