// lib/api/salons.js
import { cache } from 'react'
import { apiFetch, endpoints } from './index'

// ----------------------------------------------------------------------
// Normalizer

function normalizeSalon(salon) {
  if (!salon) return null

  const media = Array.isArray(salon.media) ? salon.media : []
  const coverUrl = media[0]?.url || media[0]?.original_url || null

  return {
    id: salon.id,
    name: salon.name || '',
    slug: salon.slug || '',
    description: salon.description || '',
    phone: salon.phone || null,
    email: salon.email || null,
    website: salon.website || null,
    status: salon.status || 'active',
    city: salon.city || '',
    cityId: salon.ville_id || null,
    address: salon.address || null,
    position: Array.isArray(salon.position)
      ? { lat: salon.position[0], lng: salon.position[1] }
      : null,
    categories: Array.isArray(salon.categories)
      ? salon.categories.filter(c => c.id !== 'other').map(c => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
        }))
      : [],
    services: Array.isArray(salon.services_data)
      ? salon.services_data.map(s => ({
          id: s.id,
          name: s.name,
          price: s.price,
          duration: s.duration,
          durationMin: s.durationMin,
          description: s.description || '',
        }))
      : [],
    staff: Array.isArray(salon.staff)
      ? salon.staff.map(s => ({
          id: s.id,
          name: s.name,
          avatar: s.avatar || null,
          role: s.role || null,
          isActive: s.is_active,
        }))
      : [],
    businessHours: salon.business_hours || null,
    media,
    coverUrl,
    rating: salon.average_rating || salon.rating || 0,
    reviewCount: salon.reviews_count || 0,
    ratingBreakdown: salon.rating_breakdown || null,
    reviews: Array.isArray(salon.reviews_list) ? salon.reviews_list : [],
    createdAt: salon.created_at || null,
    updatedAt: salon.updated_at || null,
  }
}

function normalizePaginatedResponse(data) {
  if (!data) return { salons: [], pagination: null }

  const salons = Array.isArray(data.data)
    ? data.data.map(normalizeSalon).filter(Boolean)
    : []

  return {
    salons,
    pagination: {
      currentPage: data.current_page,
      lastPage: data.last_page,
      perPage: data.per_page,
      total: data.total,
      hasMore: data.current_page < data.last_page,
    },
  }
}

// ----------------------------------------------------------------------
// Fetchers

export const getSalonsByCity = cache(async (citySlug, page = 1) => {
  const data = await apiFetch(
    `${endpoints.salons}?city=${citySlug}&page=${page}`,
    { next: { revalidate: 3600 } }
  )
  return normalizePaginatedResponse(data)
})

export const getSalonsByCategory = cache(async (categorySlug, page = 1) => {
  const data = await apiFetch(
    `${endpoints.salons}?search=${categorySlug}&page=${page}`,
    { next: { revalidate: 3600 } }
  )
  return normalizePaginatedResponse(data)
})

export const getSalonsByCategoryAndCity = cache(async (categorySlug, citySlug, page = 1) => {
  const data = await apiFetch(
    `${endpoints.salons}?search=${categorySlug}&city=${citySlug}&page=${page}`,
    { next: { revalidate: 3600 } }
  )
  return normalizePaginatedResponse(data)
})

export const getSalonsByCategoryAndSubCategoryAndCity = cache(async (categorySlug, subCategorySlug, citySlug, page = 1) => {
  const data = await apiFetch(
    `${endpoints.salons}?search=${subCategorySlug}&city=${citySlug}&page=${page}`,
    { next: { revalidate: 3600 } }
  )
  return normalizePaginatedResponse(data)
})

export const getAllSalons = cache(async (page = 1) => {
  const data = await apiFetch(
    `${endpoints.salons}?page=${page}`,
    { next: { revalidate: 3600 } }
  )
  return normalizePaginatedResponse(data)
})

export const getSalonBySlug = cache(async (slug) => {
  const data = await apiFetch(
    endpoints.salonBySlug(slug),
    { next: { revalidate: 600 } }
  )
  return data ? normalizeSalon(data) : null
})

export const getAllSalonSlugs = cache(async () => {
  const data = await apiFetch(
    `${endpoints.salons}?per_page=1000&fields=slug`,
    { next: { revalidate: 86400 } }
  )
  return Array.isArray(data?.data) ? data.data.map(s => s.slug).filter(Boolean) : []
})

export const getSalonAvailability = cache(async (salonId, date, staffId = null, duration = 30) => {
  if (!salonId || !date) return []

  const params = new URLSearchParams({ date, duration: String(duration) })
  if (staffId && staffId !== 'no-preference') params.append('staff_id', String(staffId))

  const data = await apiFetch(
    `${endpoints.salonAvailability(salonId)}?${params.toString()}`,
    { next: { revalidate: 60 } }
  )
  return data || []
})