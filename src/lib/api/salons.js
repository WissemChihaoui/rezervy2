// lib/api/salons.js
import { cache } from 'react'
import { apiFetch, endpoints } from './index'

export const getSalonBySlug = cache(async (slug) => {
  const data = await apiFetch(endpoints.salonBySlug(slug), {
    next: { revalidate: 600 },
  })
  return data || null
})

export const getSalonsByCategory = cache(async (categorySlug) => {
  const data = await apiFetch(`${endpoints.salons}?category=${categorySlug}`, {
    next: { revalidate: 3600 },
  })
  return data || []
})

export const getSalonsByCategoryAndCity = cache(async (categorySlug, citySlug) => {
  const data = await apiFetch(`${endpoints.salons}?category=${categorySlug}&city=${citySlug}`, {
    next: { revalidate: 3600 },
  })
  return data || []
})

export const getSalonsByCategoryAndSubCategoryAndCity = cache(async (categorySlug, subCategorySlug, citySlug) => {
  const data = await apiFetch(
    `${endpoints.salons}?category=${categorySlug}&subcategory=${subCategorySlug}&city=${citySlug}`,
    { next: { revalidate: 3600 } }
  )
  return data || []
})

export const getSalonsByCity = cache(async (citySlug) => {
  const data = await apiFetch(`${endpoints.salons}?city=${citySlug}`, {
    next: { revalidate: 3600 },
  })
  return data || []
})

export const getAllSalonSlugs = cache(async () => {
  const data = await apiFetch(`${endpoints.salons}?fields=slug`, {
    next: { revalidate: 86400 },
  })
  return data || []
})

export const getSalonAvailability = cache(async (salonId, date, staffId = null, duration = 30) => {
  if (!salonId || !date) return []

  const params = new URLSearchParams({ date, duration })
  if (staffId && staffId !== 'no-preference') params.append('staff_id', staffId)

  const data = await apiFetch(
    `${endpoints.salonAvailability(salonId)}?${params.toString()}`,
    { next: { revalidate: 60 } }
  )
  return data || []
})