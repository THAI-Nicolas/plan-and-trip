const THIRTY_DAYS_IN_SECONDS = 60 * 60 * 24 * 30

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', 'nuxt-auth-utils'],
  $development: {
    runtimeConfig: {
      uploadDir: '.data/uploads',
      public: {
        siteUrl: 'http://localhost:3000',
        contactEmail: 'contact@planandtrip.test'
      }
    }
  },
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  css: ['~/assets/css/main.css'],
  ui: {
    colorMode: false
  },
  runtimeConfig: {
    // Remplacées par les variables d'environnement NUXT_…, par exemple NUXT_DATABASE_URL
    databaseUrl: '',
    uploadDir: '',
    photonUrl: 'https://photon.komoot.io/api',
    public: {
      siteUrl: '',
      contactEmail: ''
    },
    session: {
      maxAge: THIRTY_DAYS_IN_SECONDS
    }
  },
  // Créées une fois au build : le serveur n'a plus qu'à envoyer le fichier
  routeRules: {
    '/': { prerender: true },
    '/mentions-legales': { prerender: true },
    '/confidentialite': { prerender: true },
    '/conditions': { prerender: true }
  },
  experimental: {
    defaults: {
      // La page suivante se charge au survol, au toucher ou au clavier, pas dès que son lien est visible
      nuxtLink: { prefetchOn: { visibility: false, interaction: true } }
    }
  },
  compatibilityDate: '2026-12-15',
  nitro: {
    compressPublicAssets: { gzip: true, brotli: true }
  },
  hooks: {
    // Ces valeurs sont écrites dans les pages créées au build : les ajouter après ne change rien
    'build:before'() {
      if (process.env.NODE_ENV !== 'production') return
      for (const name of ['NUXT_PUBLIC_SITE_URL', 'NUXT_PUBLIC_CONTACT_EMAIL']) {
        if (!process.env[name]) console.warn(`${name} est vide. À remplir dans le .env avant le build de mise en ligne.`)
      }
    },
    // Par défaut, Nuxt précharge les images et les fichiers JavaScript importés, même ceux qui ne servent pas à la page.
    'build:manifest'(manifest) {
      for (const file of Object.values(manifest)) {
        if (file.resourceType === 'script') file.prefetch = false
        // Le format AVIF n'est pas reconnu comme une image
        if (file.resourceType === 'image' || file.file.endsWith('.avif')) file.prefetch = file.preload = false
      }
    }
  },
  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
