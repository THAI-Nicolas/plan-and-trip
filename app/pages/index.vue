<script setup lang="ts">
definePageMeta({ layout: 'public' })

useSmoothScroll()

const siteUrl = useSiteUrl()
const description = `Prépare ton itinéraire, tes activités et ton budget, seul ou avec tes amis. Gratuit jusqu'à ${PLAN_TRIP_LIMITS.free} voyages.`

usePublicSeo({ title: 'Planifier un voyage seul ou en groupe', description })

// Données lues par les moteurs de recherche pour identifier le site et l'application
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          'name': 'plan&trip',
          'alternateName': 'planandtrip',
          'url': siteUrl,
          'inLanguage': 'fr'
        },
        {
          '@type': 'WebApplication',
          'name': 'plan&trip',
          'url': siteUrl,
          description,
          'applicationCategory': 'TravelApplication',
          'operatingSystem': 'Web',
          'inLanguage': 'fr',
          'offers': { '@type': 'Offer', 'price': 0, 'priceCurrency': 'EUR' }
        }
      ]
    })
  }]
})
</script>

<template>
  <div>
    <LandingHero />
    <LandingItinerary />
    <LandingShare />
    <LandingBudgets />
    <section
      aria-label="Notes et messages"
      class="grid lg:grid-cols-2"
    >
      <LandingNotes />
      <LandingMessages />
    </section>
    <LandingStatement />
    <LandingFeatures />
    <LandingGallery />
    <LandingPricing />
    <LandingQuestions />
    <LandingClosing />
  </div>
</template>
