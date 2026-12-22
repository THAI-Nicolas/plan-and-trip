<template>
  <UFooter
    :ui="{
      container: 'flex max-w-none flex-col-reverse items-start gap-4 px-6 py-8 sm:flex-row-reverse sm:items-center sm:justify-between lg:px-10 lg:py-8',
      left: 'mt-0 flex-none lg:order-none lg:flex-none',
      center: 'hidden',
      right: 'flex-none lg:order-none lg:flex-none'
    }"
  >
    <template #left>
      <UiLogo />
    </template>

    <template #right>
      <nav aria-label="Pied de page">
        <ul class="flex flex-wrap gap-x-6 gap-y-2 pointer-coarse:gap-y-0">
          <li
            v-for="page in LEGAL_PAGES"
            :key="page.to"
          >
            <NuxtLink
              :to="page.to"
              class="inline-flex items-center rounded-sm text-sm font-medium text-highlighted underline-offset-4 outline-offset-4 outline-primary hover:underline focus-visible:outline-2 pointer-coarse:min-h-11"
            >
              {{ page.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </template>
  </UFooter>
</template>
