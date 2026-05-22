// lib/api/blog.js
import { cache } from 'react'
import { apiFetch, endpoints } from './index'


// with this — inline helper, no dependency needed
function toSlug(str) {
  if (!str) return ''
  return str
    .toLowerCase()
    .normalize('NFD')                        // decompose accents: é → e + ́
    .replace(/[\u0300-\u036f]/g, '')         // strip accent marks
    .replace(/[^a-z0-9\s-]/g, '')           // remove special chars
    .trim()
    .replace(/\s+/g, '-')                    // spaces to hyphens
    .replace(/-+/g, '-')                     // collapse multiple hyphens
}

// ----------------------------------------------------------------------
// Helpers

const rawBaseUrl = (typeof window === 'undefined')
  ? process.env.NEXT_PUBLIC_SERVER_URL || 'https://api.rezervy.io'
  : window.location.origin

function toAbsoluteMediaUrl(url) {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()
  if (!trimmed) return ''
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed
  if (trimmed.startsWith('//')) return `https:${trimmed}`
  return `${rawBaseUrl}${trimmed.startsWith('/') ? trimmed : `/${trimmed}`}`
}

function normalizeTag(tag) {
  if (!tag) return null
  if (typeof tag === 'string') return { name: tag, slug: toSlug(tag) }
  return {
    id: tag.id,
    name: tag.name || tag.slug || '',
    slug: tag.slug || toSlug(tag.name || ''),
  }
}

export function normalizeBlogPost(post) {
  if (!post) return null

  const views = Number(post.totalViews ?? post.total_views ?? post.views ?? 0)
  const tags = Array.isArray(post.tags) ? post.tags.map(normalizeTag).filter(Boolean) : []
  const category = post.category
    ? {
        id: post.category.id,
        name: post.category.name,
        slug: post.category.slug,
        description: post.category.description || '',
        image: post.category.image || '',
      }
    : null
  const coverUrl = toAbsoluteMediaUrl(post.coverUrl || post.cover_url || post.cover_image)
  const publishedAt = post.publishedAt || post.published_at || post.createdAt || post.created_at || null
  const updatedAt = post.updatedAt || post.updated_at || null

  return {
    id: post.id,
    title: post.title || '',
    slug: post.slug || '',
    excerpt: post.excerpt || post.description || '',
    description: post.description || post.excerpt || '',
    content: post.content || '',
    publish: post.publish || 'published',
    category,
    tags,
    coverUrl,
    coverAlt: post.coverAlt || post.title || '',
    thumbnail: {
      url: coverUrl,
      alt: post.coverAlt || post.title || '',
    },
    totalComments: Number(post.totalComments ?? post.total_comments ?? 0),
    totalViews: views,
    totalShares: Number(post.totalShares ?? post.total_shares ?? Math.max(1, Math.floor(views / 7))),
    createdAt: publishedAt,
    publishedAt,
    updatedAt,
    author: post.author || { name: 'Equipe Rezervy', avatarUrl: '' },
  }
}

export function toBlogCardPost(post) {
  const normalized = normalizeBlogPost(post)
  if (!normalized) return null

  return {
    id: normalized.id,
    slug: normalized.slug,
    title: normalized.title,
    description: normalized.excerpt,
    coverUrl: normalized.coverUrl,
    coverAlt: normalized.coverAlt || normalized.title,
    createdAt: normalized.createdAt || normalized.publishedAt,
    totalViews: normalized.totalViews,
    totalShares: normalized.totalShares,
    totalComments: normalized.totalComments,
    category: normalized.category,
    tags: normalized.tags,
    author: {
      name: normalized.author?.name || 'Equipe Rezervy',
      avatarUrl: normalized.author?.avatarUrl || normalized.author?.avatar || '',
    },
  }
}

export function buildBlogCategories(posts = []) {
  const categoriesBySlug = new Map()

  posts.forEach((post) => {
    if (!post?.category?.slug) return
    const current = categoriesBySlug.get(post.category.slug) || {
      id: post.category.id,
      name: post.category.name,
      slug: post.category.slug,
      count: 0,
    }
    categoriesBySlug.set(post.category.slug, { ...current, count: current.count + 1 })
  })

  return Array.from(categoriesBySlug.values()).sort((a, b) => a.name.localeCompare(b.name, 'fr'))
}

export function buildBlogTags(posts = []) {
  const tagsBySlug = new Map()

  posts.forEach((post) => {
    ;(post?.tags || []).forEach((tag) => {
      const normalizedTag = normalizeTag(tag)
      if (!normalizedTag?.slug) return
      if (!tagsBySlug.has(normalizedTag.slug)) tagsBySlug.set(normalizedTag.slug, normalizedTag)
    })
  })

  return Array.from(tagsBySlug.values()).sort((a, b) => a.name.localeCompare(b.name, 'fr'))
}

// ----------------------------------------------------------------------
// Fetchers

export const getBlogPosts = cache(async () => {
  const data = await apiFetch(endpoints.blogPosts, {
    next: { revalidate: 3600 },
  })

  const posts = Array.isArray(data) ? data : []
  return posts.map(normalizeBlogPost).filter(Boolean)
})

export const getBlogPostBySlug = cache(async (slug) => {
  const posts = await getBlogPosts()
  return posts.find((post) => post.slug === slug) || null
})