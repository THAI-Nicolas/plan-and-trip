export function useSiteUrl() {
  return useRuntimeConfig().public.siteUrl || useRequestURL().origin
}
