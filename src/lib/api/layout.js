// lib/api/layout.js
import { cache } from 'react'
import { apiFetch, endpoints } from './index'

export const getLayoutData = cache(async () => {
  const data = await apiFetch(endpoints.layout, {
    next: { revalidate: 86400 },  // 24h — categories and cities rarely change
  })

  return {
    categories: data?.categories || [],
    cities: data?.cities || [],
  }
})

export const getCategories = cache(async () => {
  const { categories } = await getLayoutData()
  return categories
})

export const getCities = cache(async () => {
  const { cities } = await getLayoutData()
  return cities
})

export const getCategoryBySlug = cache(async (slug) => {
  const categories = await getCategories()
  return categories.find(c => c.slug === slug) || null
})

export const getCityBySlug = cache(async (slug) => {
  const cities = await getCities()
  return cities.find(c => c.slug === slug) || null
})