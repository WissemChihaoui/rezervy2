export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/salon/*/reservation',
          '/account/',
          '/auth/',
        ],
      },
    ],
    sitemap: 'https://rezervy.io/sitemap.xml',
  }
}