<script setup lang="ts">
const { loggedIn } = useUserSession()

const periods = [
  { label: 'Par mois', value: 'month' },
  { label: 'Par an', value: 'year' }
]
const period = ref<BillingPeriod>('month')

// Communs aux deux plans : prix en très grand, chaque plan remplit la moitié de l'écran
const planUi = {
  root: 'content-start rounded-none px-6 py-18 ring-0 lg:px-10 lg:py-22',
  titleWrapper: 'min-h-11 flex-wrap justify-between',
  title: 'text-4xl sm:text-5xl',
  priceWrapper: 'mt-8 flex-col items-start gap-3',
  price: 'text-[clamp(4rem,21vw,9rem)] leading-none font-bold tracking-tighter sm:text-[clamp(4rem,21vw,9rem)] lg:text-[clamp(5rem,10.5vw,12rem)]',
  billing: 'min-h-7 text-lg',
  features: 'mt-4',
  featureTitle: 'text-lg font-medium',
  footer: 'items-start',
  terms: 'text-left text-sm'
}
</script>

<template>
  <section
    id="tarifs"
    aria-label="Tarifs"
    class="grid lg:grid-cols-2"
  >
    <UPricingPlan
      :as="{ title: 'h2' }"
      :title="PLAN_LABELS.free"
      :features="[
        `${PLAN_TRIP_LIMITS.free} voyages créés`,
        `${PLAN_MEMBER_LIMITS.free} membres par voyage`,
        'Carte des étapes'
      ]"
      :button="{
        ...loggedIn ? { label: 'Mes voyages', to: '/voyages' } : { label: 'Créer un compte', to: '/inscription' },
        size: 'xl',
        block: false
      }"
      :ui="{ ...planUi, featureTitle: [planUi.featureTitle, 'text-default'] }"
    >
      <template #price>
        <LandingPrice :cents="0" />
      </template>
      <template #billing>
        sans limite de durée
      </template>
    </UPricingPlan>

    <UPricingPlan
      :as="{ title: 'h2' }"
      variant="solid"
      :title="PLAN_LABELS.pro"
      :features="[
        'Voyages sans limite',
        'Membres sans limite',
        'Carte en temps réel'
      ]"
      :button="loggedIn ? undefined : {
        label: 'Passer Pro',
        to: '/inscription',
        size: 'xl',
        block: false,
        class: 'bg-white text-primary hover:bg-ink-100 focus-visible:outline-white active:bg-ink-100'
      }"
      terms="Paiement simulé. Aucun paiement réel."
      :ui="{
        ...planUi,
        billing: [planUi.billing, 'text-white'],
        featureIcon: 'text-white',
        featureTitle: [planUi.featureTitle, 'text-white'],
        terms: [planUi.terms, 'text-ink-300']
      }"
    >
      <template #badge>
        <UTabs
          v-model="period"
          :items="periods"
          :content="false"
          role="group"
          aria-label="Prix du plan Pro"
          :ui="{
            list: 'bg-ink-800',
            indicator: 'bg-white',
            trigger: 'data-[state=active]:text-primary data-[state=inactive]:text-white hover:data-[state=inactive]:not-disabled:text-white focus-visible:outline-white'
          }"
        />
      </template>
      <template #price>
        <LandingPrice :cents="PRO_PRICES[period]" />
      </template>
      <template #billing>
        {{ period === 'month' ? 'par mois' : 'par an, 2 mois offerts' }}
      </template>
    </UPricingPlan>
  </section>
</template>
