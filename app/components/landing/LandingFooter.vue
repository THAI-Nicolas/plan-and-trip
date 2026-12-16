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
    </template>

    <template #right>
      <nav
        aria-label="Pied de page"
        class="flex flex-col gap-3"
      >
        <ul
          v-for="(links, i) in [LANDING_SECTIONS, LEGAL_PAGES]"
          :key="i"
          class="flex flex-wrap gap-x-6 gap-y-2"
        >
          <li
            v-for="link in links"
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
      </nav>
    </template>
  </UFooter>
</template>
