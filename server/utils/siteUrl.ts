import type { H3Event } from 'h3'

// Même règle que useSiteUrl, pour robots.txt et sitemap.xml
export function getSiteUrl(event: H3Event) {
  return useRuntimeConfig(event).public.siteUrl || getRequestURL(event).origin
}
