<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { tripId } = defineProps<{ tripId: string }>()

const items = computed<NavigationMenuItem[]>(() => [
  { label: 'Itinéraire', icon: 'i-lucide-map-pin', to: `/voyages/${tripId}/itineraire` },
  { label: 'Budget', icon: 'i-lucide-wallet', to: `/voyages/${tripId}/budget` },
  { label: 'Notes', icon: 'i-lucide-list-checks', to: `/voyages/${tripId}/notes` },
  { label: 'Groupe', icon: 'i-lucide-users', to: `/voyages/${tripId}/groupe` }
])

// Un élément atteint au clavier ne doit pas rester caché derrière la barre du bas
useHead({ htmlAttrs: { class: 'max-sm:scroll-pb-20' } })
</script>

<template>
  <UNavigationMenu
    :items="items"
    variant="link"
    highlight
    aria-label="Voyage"
    class="border-default bg-default max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-40 max-sm:border-t max-sm:pb-[env(safe-area-inset-bottom)] sm:border-b"
    :ui="{
      root: 'max-sm:[&>div]:flex-1',
      list: 'max-sm:w-full sm:-ms-2.5',
      item: 'py-1 max-sm:flex-1 sm:py-2',
      link: 'max-sm:flex-col max-sm:gap-0.5 max-sm:text-xs sm:text-base',
      linkLeadingIcon: 'sm:hidden'
    }"
  />
</template>
