<script setup lang="ts">
import type { UserIdentity } from '#shared/types/auth'

// Provisoire : à remplacer par le vrai écran de l'application quand il sera terminé
const { viewer } = defineProps<{ viewer: UserIdentity }>()

const TABS = ['Itinéraire', 'Budget', 'Notes', 'Groupe']
</script>

<template>
  <div class="flex flex-col overflow-hidden bg-default text-default">
    <LandingAppHeader class="px-6 pt-5 lg:px-14 lg:pt-7" />
    <ul class="mt-5 flex gap-7 border-b border-default px-6 lg:px-14">
      <li
        v-for="(tab, i) in TABS"
        :key="tab"
        class="-mb-px border-b-3 pb-3"
        :class="i === 0 ? 'border-primary font-semibold text-highlighted' : 'border-transparent font-medium text-muted'"
      >
        {{ tab }}
      </li>
    </ul>
    <div class="grid min-h-0 flex-1 grid-cols-2 grid-rows-1">
      <div class="px-6 pt-6 lg:pr-8 lg:pl-14">
        <div class="mb-3 flex items-center justify-between gap-2">
          <p class="font-display text-xl font-semibold tracking-tight whitespace-nowrap lg:text-2xl text-highlighted">
            {{ DEMO_TRIP.steps.length }} étapes
          </p>
          <span class="rounded-full bg-primary px-4 py-2 font-semibold whitespace-nowrap text-white">Ajouter une étape</span>
        </div>
        <LandingAppSteps :viewer="viewer" />
      </div>
      <LandingAppMap :viewer="viewer" />
    </div>
  </div>
</template>
