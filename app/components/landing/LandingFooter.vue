<script setup lang="ts">
const COLUMNS = [
  { id: 'pied-site', title: 'Le site', links: LANDING_SECTIONS },
  { id: 'pied-informations', title: 'Informations', links: LEGAL_PAGES }
]
</script>

<template>
  <UFooter
    class="bg-primary"
    :ui="{
      container: 'flex flex-col-reverse items-start gap-10 px-6 py-10 sm:flex-row-reverse sm:justify-between lg:items-start lg:py-12',
      left: 'mt-0 flex-none flex-col items-start gap-3 lg:order-none lg:flex-none',
      center: 'hidden',
      right: 'flex-none lg:order-none lg:flex-none'
    }"
  >
    <template #left>
      <UiLogo inverted />
      <p class="text-navy-200">
        Ton voyage, étape par étape.
      </p>
    </template>

    <template #right>
      <nav
        aria-label="Pied de page"
        class="grid grid-cols-2 gap-8 sm:gap-16"
      >
        <div
          v-for="column in COLUMNS"
          :key="column.id"
        >
          <p
            :id="column.id"
            class="text-sm text-navy-200"
          >
            {{ column.title }}
          </p>
          <ul
            :aria-labelledby="column.id"
            class="mt-3 flex flex-col gap-2 pointer-coarse:mt-1 pointer-coarse:gap-0"
          >
            <li
              v-for="link in column.links"
              :key="link.to"
            >
              <NuxtLink
                :to="link.to"
                class="inline-flex items-center rounded-sm text-sm font-semibold text-white underline-offset-4 outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white pointer-coarse:min-h-11"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </nav>
    </template>
  </UFooter>
</template>
