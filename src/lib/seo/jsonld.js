// lib/seo/jsonld.js

const SITE_URL = 'https://rezervy.io'
const SITE_NAME = 'Rezervy'

// ----------------------------------------------------------------------

export function buildBreadcrumbJsonLd(items) {
  // items = [{ name: 'Accueil', path: '/' }, { name: 'Coiffure', path: '/coiffure' }, ...]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function buildCategoryJsonLd(category, cities) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${category.name} en Tunisie`,
      description: category.description || `Salons de ${category.name.toLowerCase()} dans les 24 gouvernorats de Tunisie`,
      url: `https://rezervy.io/${category.slug}`,
      inLanguage: 'fr-TN',
      ...(category.image_url && {
        image: {
          '@type': 'ImageObject',
          url: category.image_url,
          width: 1200,
          height: 630,
        },
      }),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${category.name} par gouvernorat`,
      numberOfItems: cities.length,
      itemListElement: cities.map((city, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${category.name} à ${city.name}`,
        url: `https://rezervy.io/${category.slug}/${city.slug}`,
      })),
    },
    buildBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: category.name, path: `/${category.slug}` },
    ]),
  ]
}

export function buildCategoryAndCityJsonLd(category, city, salons = []) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${category.name} à ${city.name}`,
      description: `Salons de ${category.name.toLowerCase()} à ${city.name}`,
      url: `https://rezervy.io/${category.slug}/${city.slug}`,
      inLanguage: 'fr-TN',
    },
    ...(salons.length > 0 ? [{
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: salons.length,
      itemListElement: salons.map((salon, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: salon.name,
        url: `https://rezervy.io/salon/${salon.slug}`,
        ...(salon.rating > 0 && {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: salon.rating,
            reviewCount: salon.reviewCount,
            bestRating: 5,
          },
        }),
      })),
    }] : []),
    buildBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: category.name, path: `/${category.slug}` },
      { name: city.name, path: `/${category.slug}/${city.slug}` },
    ]),
  ]
}

export function buildSubCategoryAndCityJsonLd(category, subCategorySlug, city, salons = []) {
  const subCategoryName = subCategorySlug.replace(/-/g, ' ')

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${subCategoryName} à ${city.name}`,
      url: `${SITE_URL}/${category.slug}/${subCategorySlug}/${city.slug}`,
      inLanguage: 'fr-TN',
    },
    ...(salons.length > 0 ? [{
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: salons.length,
      itemListElement: salons.map((salon, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: salon.name,
        url: `${SITE_URL}/salon/${salon.slug}`,
      })),
    }] : []),
    buildBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: category.name, path: `/${category.slug}` },
      { name: subCategoryName, path: `/${category.slug}/${subCategorySlug}` },
      { name: city.name, path: `/${category.slug}/${subCategorySlug}/${city.slug}` },
    ]),
  ]
}

export function buildSalonDetailJsonLd(salon) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: salon.name,
    description: salon.description || '',
    url: `${SITE_URL}/salon/${salon.slug}`,
    image: salon.coverUrl || salon.cover_image || '',
    telephone: salon.phone || salon.telephone || '',
    address: {
      '@type': 'PostalAddress',
      streetAddress: salon.address || '',
      addressLocality: salon.city || '',
      addressCountry: 'TN',
    },
    ...(salon.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: salon.rating,
        reviewCount: salon.reviewCount || salon.review_count || 0,
        bestRating: 5,
        worstRating: 1,
      },
    }),
    ...(salon.openingHours && {
      openingHoursSpecification: salon.openingHours.map((oh) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${oh.day}`,
        opens: oh.open,
        closes: oh.close,
      })),
    }),
    ...(salon.services?.length > 0 && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: salon.services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            description: service.description || '',
          },
          price: service.price || '',
          priceCurrency: 'TND',
        })),
      },
    }),
  }
}

export function buildFaqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildBlogPostJsonLd(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt || post.description,
    image: post.coverUrl,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      '@type': 'Organization',
      name: post.author?.name || 'Equipe Rezervy',
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
    inLanguage: 'fr-TN',
  }
}

export function buildSalonsHubJsonLd(cities) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Salons de beauté en Tunisie',
      url: `${SITE_URL}/salons`,
      inLanguage: 'fr-TN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Salons par gouvernorat',
      numberOfItems: cities.length,
      itemListElement: cities.map((city, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `Salons à ${city.name}`,
        url: `${SITE_URL}/salons/${city.slug}`,
      })),
    },
  ]
}

// add these to your existing lib/seo/jsonld.js

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Rezervy',
    url: 'https://rezervy.io',
    description: 'Plateforme de réservation de salons de beauté en Tunisie',
    inLanguage: 'fr-TN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://rezervy.io/salons/{search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Rezervy',
    url: 'https://rezervy.io',
    logo: {
      '@type': 'ImageObject',
      url: 'https://rezervy.io/logo.png',
      width: 200,
      height: 60,
    },
    sameAs: [
      'https://www.facebook.com/rezervy',
      'https://www.instagram.com/rezervy',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      availableLanguage: 'French',
    },
  }
}

export function buildHomeAggregateRatingJsonLd(stats) {
  // pull average_rating and appointments_booked from stats
  const ratingstat = stats.find(s => s.slug === 'average_rating')
  const reviewStat = stats.find(s => s.slug === 'appointments_booked')

  if (!ratingstat) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Rezervy',
    url: 'https://rezervy.io',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: ratingstat.value,
      bestRating: 5,
      worstRating: 1,
      reviewCount: reviewStat ? Math.floor(reviewStat.value * 1000) : 1000,
    },
  }
}

export function buildHomeTestimonialsJsonLd(testimonials) {
  if (!testimonials?.length) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Rezervy — Plateforme de réservation beauté',
    url: 'https://rezervy.io',
    review: testimonials.map(t => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: t.name,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: t.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: t.comment,
      datePublished: t.publishedAt,
    })),
  }
}