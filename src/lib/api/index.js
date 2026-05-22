import { CONFIG } from 'src/config-global'

const API_BASE = CONFIG.serverUrl

export async function apiFetch(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!res.ok) {
    console.error(`API error: ${res.status} on ${endpoint}`)
    return null
  }

  const json = await res.json()
  return json.success ? json.data : null
}

export const endpoints = {
  // layout
  layout:                 '/api/client/layout/data',
  home:                   '/api/client/layout/home-content',

  // salons
  salons:                 '/api/client/salons',
  salonBySlug:            (slug) => `/api/client/salons/${slug}`,
  salonAvailability:      (id) => `/api/client/salons/${id}/availability`,

  // blog
  blogPosts:              '/api/client/blog-posts',
}