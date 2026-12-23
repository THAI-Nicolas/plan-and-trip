interface PublicSeo {
  title: string
  description: string
}

// Titre, description et aperçu de partage d'une page ouverte aux moteurs de recherche
export function usePublicSeo({ title, description }: PublicSeo) {
  const siteUrl = useSiteUrl()
  // Sans les paramètres de l'adresse, pour que /connexion?retour=… ne compte pas comme une autre page
  const url = new URL(useRoute().path, siteUrl).href

  useSeoMeta({
    title,
    description,
    robots: 'index, follow',
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    ogType: 'website',
    ogSiteName: 'plan&trip',
    ogLocale: 'fr_FR',
    ogImage: new URL('/partage.jpg', siteUrl).href,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: '« Planifie ton voyage, seul ou en groupe », entouré de blocs aux couleurs de quatre amis',
    twitterCard: 'summary_large_image'
  })

  useHead({ link: [{ rel: 'canonical', href: url }] })
}
