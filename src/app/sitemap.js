import { getCategories, getCities } from 'src/lib/api/layout'
import { getAllSalonSlugs } from 'src/lib/api/salons'
import { getBlogPosts } from 'src/lib/api/blog'

const SITE_URL = 'https://rezervy.io'

export default async function sitemap() {
  const [categories, cities, salons, posts] = await Promise.all([
    getCategories(),
    getCities(),
    getAllSalonSlugs(),
    getBlogPosts(),
  ])

  const staticPages = [
    { url: SITE_URL, priority: 1.0, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/salons`, priority: 0.8, changeFrequency: 'weekly' },
    { url: `${SITE_URL}/blog`, priority: 0.7, changeFrequency: 'weekly' },
    { url: `${SITE_URL}/faqs`, priority: 0.5, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/contact`, priority: 0.4, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/a-propos`, priority: 0.4, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/devenir-partenaire`, priority: 0.6, changeFrequency: 'monthly' },
  ]

  const categoryPages = categories.map((cat) => ({
    url: `${SITE_URL}/${cat.slug}`,
    priority: 0.9,
    changeFrequency: 'weekly',
  }))

  const categoryAndCityPages = categories.flatMap((cat) =>
    cities.map((city) => ({
      url: `${SITE_URL}/${cat.slug}/${city.slug}`,
      priority: 0.8,
      changeFrequency: 'weekly',
    }))
  )

  const cityPages = cities.map((city) => ({
    url: `${SITE_URL}/salons/${city.slug}`,
    priority: 0.7,
    changeFrequency: 'weekly',
  }))

  const salonPages = salons.map((s) => ({
    url: `${SITE_URL}/salon/${s.slug}`,
    priority: 0.8,
    changeFrequency: 'weekly',
  }))

  const blogPages = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt || post.publishedAt,
    priority: 0.6,
    changeFrequency: 'monthly',
  }))

  return [
    ...staticPages,
    ...categoryPages,
    ...categoryAndCityPages,
    ...cityPages,
    ...salonPages,
    ...blogPages,
  ]
}