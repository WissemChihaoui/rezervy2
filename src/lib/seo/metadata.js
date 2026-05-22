// lib/seo/metadata.js

const SITE_URL = 'https://rezervy.io'
const SITE_NAME = 'Rezervy'
const SITE_AUTHOR = 'Rezervy'
const SITE_PUBLISHER = 'Rezervy'
const DEFAULT_DESCRIPTION = 'Réservez votre salon de beauté en Tunisie en quelques clics. Coiffure, hammam, spa, barbier — trouvez et réservez en ligne dans les 24 gouvernorats.'
const DEFAULT_KEYWORDS = [
  'réservation salon tunisie',
  'coiffeur tunisie',
  'salon beauté tunisie',
  'hammam tunisie',
  'spa tunisie',
  'barbier tunisie',
  'réserver coiffeur en ligne',
  'salon en ligne tunisie',
]

// ----------------------------------------------------------------------

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = [],
  path = '',
  image = null,
  type = 'website',
  noindex = false,
  publishedAt = null,
  updatedAt = null,
  author = SITE_AUTHOR,
} = {}) {
  const url = `${SITE_URL}${path}`
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  const mergedKeywords = [...DEFAULT_KEYWORDS, ...keywords]

  // OG image — prefer explicit image, fallback to dynamic route, then static
  const ogImageUrl = image?.startsWith('http')
    ? image
    : image
      ? `${SITE_URL}${image}`
      : `${SITE_URL}/api/og?title=${encodeURIComponent(title || SITE_NAME)}&path=${encodeURIComponent(path)}`

  return {
    title: fullTitle,
    description,
    keywords: mergedKeywords,
    authors: [{ name: author, url: SITE_URL }],
    creator: SITE_AUTHOR,
    publisher: SITE_PUBLISHER,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
    },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'fr_TN',
      type,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
          type: 'image/jpeg',
        },
      ],
      ...(publishedAt && { publishedTime: publishedAt }),
      ...(updatedAt && { modifiedTime: updatedAt }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: ogImageUrl, alt: fullTitle }],
      creator: '@rezervy',
      site: '@rezervy',
    },
  }
}

// ----------------------------------------------------------------------
// Per-route metadata builders

export function buildHomeMetadata() {
  const ogUrl = `https://rezervy.io/api/og?title=${encodeURIComponent('Réservation beauté en Tunisie')}&subtitle=${encodeURIComponent('Coiffure · Hammam · Spa · Barbier — 24 gouvernorats')}`

  return buildMetadata({
    title: 'Réservation beauté en Tunisie',
    description: 'Réservez votre salon de beauté en Tunisie en quelques clics. Coiffure, hammam, spa, barbier — trouvez et réservez en ligne dans les 24 gouvernorats.',
    path: '/',
    image: ogUrl,
    keywords: [
      'réservation salon tunisie',
      'réserver coiffeur en ligne tunisie',
      'salon beauté tunisie',
      'plateforme beauté tunisie',
      'coiffeur tunisie',
      'hammam tunisie',
      'spa tunisie',
      'barbier tunisie',
      'rezervy',
    ],
  })
}

export function buildCategoryMetadata(category) {
  const ogUrl = category.image_url
    ? category.image_url
    : `https://rezervy.io/api/og?title=${encodeURIComponent(`${category.name} en Tunisie`)}&subtitle=${encodeURIComponent('Réservez en ligne dans les 24 gouvernorats')}`

  return buildMetadata({
    title: `${category.name} en Tunisie`,
    description: `Trouvez et réservez les meilleurs salons de ${category.name.toLowerCase()} en Tunisie. Comparez les établissements dans les 24 gouvernorats et réservez en ligne.`,
    path: `/${category.slug}`,
    image: ogUrl,
    keywords: [
      `${category.name.toLowerCase()} tunisie`,
      `salon ${category.name.toLowerCase()} tunisie`,
      `réserver ${category.name.toLowerCase()} en ligne`,
      `meilleur ${category.name.toLowerCase()} tunisie`,
      `${category.name.toLowerCase()} en ligne`,
    ],
  })
}

export function buildCategorySubCategoryMetadata(category, subCategorySlug) {
  const subCategoryName = subCategorySlug.replace(/-/g, ' ')

  return buildMetadata({
    title: `${subCategoryName} — ${category.name} en Tunisie`,
    description: `Réservez un salon de ${subCategoryName} en Tunisie. Trouvez les meilleurs établissements de ${category.name.toLowerCase()} près de chez vous.`,
    path: `/${category.slug}/${subCategorySlug}`,
    keywords: [
      `${subCategoryName} tunisie`,
      `${subCategoryName} ${category.name.toLowerCase()}`,
      `réserver ${subCategoryName} en ligne`,
    ],
  })
}

export function buildCategoryAndCityMetadata(category, city) {
  // city image > category image > dynamic OG
  const ogUrl = city.image_url
    || category.image_url
    || `https://rezervy.io/api/og?title=${encodeURIComponent(`${category.name} à ${city.name}`)}&subtitle=${encodeURIComponent(`Réservez en ligne à ${city.name}`)}`

  return buildMetadata({
    title: `${category.name} à ${city.name}`,
    description: `Découvrez et réservez les meilleurs salons de ${category.name.toLowerCase()} à ${city.name}. Comparez les avis, services et prix — réservation en ligne disponible.`,
    path: `/${category.slug}/${city.slug}`,
    image: ogUrl,
    keywords: [
      `${category.name.toLowerCase()} ${city.name.toLowerCase()}`,
      `salon ${category.name.toLowerCase()} ${city.name.toLowerCase()}`,
      `réserver ${category.name.toLowerCase()} ${city.name.toLowerCase()}`,
      `meilleur salon ${city.name.toLowerCase()}`,
    ],
  })
}

export function buildCategorySubCategoryMetadata(category, subCategorySlug) {
  const subCategoryName = subCategorySlug.replace(/-/g, ' ')

  // reuse category image — no extra upload needed
  const ogUrl = category.image_url
    || `https://rezervy.io/api/og?title=${encodeURIComponent(`${subCategoryName} en Tunisie`)}&subtitle=${encodeURIComponent(category.name)}`

  return buildMetadata({
    title: `${subCategoryName} en Tunisie`,
    description: `Trouvez les meilleurs salons de ${subCategoryName} en Tunisie. Choisissez votre ville et réservez en ligne.`,
    path: `/${category.slug}/${subCategorySlug}`,
    image: ogUrl,
    keywords: [
      `${subCategoryName} tunisie`,
      `${subCategoryName} ${category.name.toLowerCase()}`,
      `réserver ${subCategoryName} en ligne`,
    ],
  })
}

export function buildSubCategoryAndCityMetadata(category, subCategorySlug, city) {
  const subCategoryName = subCategorySlug.replace(/-/g, ' ')

  // city image > category image > dynamic OG
  const ogUrl = city.image_url
    || category.image_url
    || `https://rezervy.io/api/og?title=${encodeURIComponent(`${subCategoryName} à ${city.name}`)}&subtitle=${encodeURIComponent(`Réservez en ligne à ${city.name}`)}`

  return buildMetadata({
    title: `${subCategoryName} à ${city.name}`,
    description: `Les meilleurs salons de ${subCategoryName} à ${city.name}. Réservez en ligne sur Rezervy — disponibilités en temps réel.`,
    path: `/${category.slug}/${subCategorySlug}/${city.slug}`,
    image: ogUrl,
    keywords: [
      `${subCategoryName} ${city.name.toLowerCase()}`,
      `salon ${subCategoryName} ${city.name.toLowerCase()}`,
      `réserver ${subCategoryName} ${city.name.toLowerCase()}`,
    ],
  })
}


export function buildSalonsHubMetadata() {
  return buildMetadata({
    title: 'Trouver un salon en Tunisie',
    description: 'Explorez les salons de beauté dans les 24 gouvernorats de Tunisie. Coiffure, spa, hammam, barbier — réservation en ligne.',
    path: '/salons',
    keywords: [
      'salons beauté tunisie',
      'annuaire salon tunisie',
      'liste salons tunisie',
    ],
  })
}

export function buildSalonsMetadata(city) {
  return buildMetadata({
    title: `Salons de beauté à ${city.name}`,
    description: `Tous les salons de beauté à ${city.name} — coiffure, hammam, spa, barbier, onglerie. Réservez en ligne en quelques secondes.`,
    path: `/salons/${city.slug}`,
    keywords: [
      `salon beauté ${city.name.toLowerCase()}`,
      `salon ${city.name.toLowerCase()}`,
      `coiffeur ${city.name.toLowerCase()}`,
      `hammam ${city.name.toLowerCase()}`,
      `spa ${city.name.toLowerCase()}`,
    ],
  })
}

export function buildSalonDetailMetadata(salon) {
  return buildMetadata({
    title: salon.name,
    description: salon.description
      ? salon.description.slice(0, 155)
      : `Réservez en ligne chez ${salon.name} à ${salon.city}. Consultez les services, tarifs et disponibilités.`,
    path: `/salon/${salon.slug}`,
    image: salon.coverUrl || salon.cover_image || null,
    keywords: [
      salon.name.toLowerCase(),
      `${salon.name.toLowerCase()} ${salon.city?.toLowerCase() || ''}`,
      `salon ${salon.city?.toLowerCase() || ''}`,
      `réserver ${salon.name.toLowerCase()}`,
    ],
    author: salon.name,
  })
}

export function buildBlogMetadata() {
  return buildMetadata({
    title: 'Blog beauté & bien-être en Tunisie',
    description: 'Conseils beauté, tendances coiffure, soins et bien-être — le blog de Rezervy pour prendre soin de vous.',
    path: '/blog',
    keywords: [
      'blog beauté tunisie',
      'conseils coiffure',
      'tendances beauté tunisie',
      'soins visage tunisie',
    ],
  })
}

export function buildBlogPostMetadata(post) {
  return buildMetadata({
    title: post.title,
    description: post.excerpt || post.description,
    path: `/blog/${post.slug}`,
    image: post.coverUrl || null,
    type: 'article',
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    keywords: post.tags?.map((t) => t.name) || [],
    author: post.author?.name || SITE_AUTHOR,
  })
}

export function buildStaticPageMetadata(slug, title, description, keywords = []) {
  return buildMetadata({ title, description, path: `/${slug}`, keywords })
}