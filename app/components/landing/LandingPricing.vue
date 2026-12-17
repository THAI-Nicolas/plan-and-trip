<script setup lang="ts">
const { loggedIn } = useUserSession()

const periods = [
  { label: 'Par mois', value: 'month' },
  { label: 'Par an', value: 'year' }
]
const period = ref<BillingPeriod>('month')
</script>

<template>
  <section id="tarifs">
    <UContainer class="px-6 py-24 sm:py-32">
      <div class="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <h2 class="text-3xl text-balance sm:text-5xl">
          Trois voyages gratuits
        </h2>
        <!-- Change seulement le prix du plan Pro -->
        <UTabs
          v-model="period"
          :items="periods"
          :content="false"
          role="group"
          aria-label="Prix du plan Pro"
          class="w-full sm:w-72"
        />
      </div>

      <UPricingPlans class="mt-12 gap-6 lg:gap-8">
        <UPricingPlan
          :as="{ title: 'h3' }"
          :title="PLAN_LABELS.free"
          :features="[
            `${PLAN_TRIP_LIMITS.free} voyages créés`,
            `${PLAN_MEMBER_LIMITS.free} membres par voyage`,
            'Carte des étapes'
          ]"
          :button="{
            ...loggedIn ? { label: 'Mes voyages', to: '/voyages' } : { label: 'Créer un compte', to: '/inscription' },
            class: 'bg-white text-primary hover:bg-navy-100 active:bg-navy-100 focus-visible:outline-white'
          }"
          :ui="{
            root: 'bg-primary ring-0',
            title: 'text-white',
            price: 'text-white',
            featureTitle: 'text-white',
            featureIcon: 'text-secondary-500'
          }"
        >
          <template #price>
            <LandingPrice :cents="0" />
          </template>
        </UPricingPlan>

        <UPricingPlan
          :as="{ title: 'h3' }"
          :title="PLAN_LABELS.pro"
          :features="[
            'Voyages sans limite',
            'Membres sans limite',
            'Carte en temps réel'
          ]"
          :button="loggedIn ? undefined : { label: 'Passer Pro', to: '/inscription', variant: 'outline' }"
          :ui="{ featureTitle: 'text-default', billing: 'text-default' }"
        >
          <template #price>
            <LandingPrice :cents="PRO_PRICES[period]" />
          </template>
          <template #billing>
            {{ period === 'month' ? 'par mois' : 'par an, 2 mois offerts' }}
          </template>
        </UPricingPlan>
      </UPricingPlans>

      <p class="mt-6 text-sm">
        Paiement simulé. Aucun paiement réel.
      </p>
    </UContainer>
  </section>
</template>
