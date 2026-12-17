export default defineEventHandler((event) => {
  const siteUrl = getSiteUrl(event)

  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  // Les pages privées ne sont pas listées ici : elles sont en noindex, et le moteur doit pouvoir le lire
  return [
    'User-agent: *',
    'Disallow: /api/',
    '',
    `Sitemap: ${new URL('/sitemap.xml', siteUrl).href}`,
    ''
  ].join('\n')
})
