// Adresse officielle du site. Si elle n'est pas configurée, celle de la page ouverte.
export function useSiteUrl() {
  return useRuntimeConfig().public.siteUrl || useRequestURL().origin
}
