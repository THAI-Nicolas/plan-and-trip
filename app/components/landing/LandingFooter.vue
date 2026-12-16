<template>
  <UFooter
    class="bg-primary"
    :ui="{
      container: 'flex flex-col-reverse items-start gap-8 px-6 py-10 sm:flex-row-reverse sm:justify-between lg:items-start lg:py-10',
      left: 'mt-0 flex-none flex-col items-start gap-3 lg:order-none lg:flex-none',
      center: 'hidden',
      right: 'flex-none lg:order-none lg:flex-none'
    }"
  >
    <template #left>
      <UiLogo inverted />
      <p class="text-sm text-navy-200">
        Projet étudiant de BUT MMI.
      </p>
      <p
        v-for="credit in PHOTO_CREDITS"
        :key="credit.place"
        class="text-sm text-navy-200"
      >
        Photo de {{ credit.place }} recadrée, par
        <a
          :href="credit.source"
          class="rounded-sm underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >{{ credit.author }}</a>,
        licence
        <a
          :href="credit.license"
          class="rounded-sm underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >CC BY-SA 4.0</a>.
      </p>
    </template>

    <template #right>
      <nav aria-label="Pied de page">
        <ul class="flex flex-wrap gap-x-6">
          <li
            v-for="section in LANDING_SECTIONS"
            :key="section.to"
          >
            <NuxtLink
              :to="section.to"
              class="inline-flex items-center rounded-sm text-sm font-semibold text-white underline-offset-4 outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white pointer-coarse:min-h-11"
            >
              {{ section.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </template>
  </UFooter>
</template>
