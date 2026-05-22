// lib/api/home.js
import { cache } from 'react'
import { apiFetch, endpoints } from './index'

function normalizeTestimonial(t) {
  if (!t) return null
  return {
    id: t.id,
    name: t.name || '',
    avatar: t.avatar || null,
    rating: t.rating || 5,
    comment: t.comment || '',
    position: t.position || null,
    publishedAt: t.published_at || t.publishedAt || null,
  }
}

function normalizeStat(s) {
  if (!s) return null
  return {
    id: s.id,
    slug: s.slug,
    label: s.label,
    value: s.value,
    unit: s.unit || '',
    toFixed: s.to_fixed ?? 0,
    displayOrder: s.display_order ?? 0,
  }
}

function normalizeFaq(f) {
  if (!f) return null
  return {
    id: f.id,
    question: f.question || '',
    answer: f.answer || '',
  }
}

export const getHomeContent = cache(async () => {
  const data = await apiFetch(endpoints.home, {
    next: { revalidate: 3600 },
  })

  return {
    stats: (data?.stats || []).map(normalizeStat).filter(Boolean).sort((a, b) => a.displayOrder - b.displayOrder),
    faqs: (data?.faqs || []).map(normalizeFaq).filter(Boolean),
    testimonials: (data?.testimonials || []).map(normalizeTestimonial).filter(Boolean),
  }
})