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
    // Remplacé par NUXT_DATABASE_URL
    databaseUrl: '',
    // Remplacé par NUXT_UPLOAD_DIR
    uploadDir: '',
    public: {
      // Remplacé par NUXT_PUBLIC_SITE_URL
      siteUrl: '',
      // Remplacé par NUXT_PUBLIC_CONTACT_EMAIL
      contactEmail: ''
    },
    session: {
      maxAge: 60 * 60 * 24 * 30 // 30 jours
    }
  },
  compatibilityDate: '2026-12-15',
  hooks: {
    // Par défaut, Nuxt précharge toutes les images importées, même celles qui ne s'affichent pas.
    'build:manifest'(manifest) {
      for (const file of Object.values(manifest)) {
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
