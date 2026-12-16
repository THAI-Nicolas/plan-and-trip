<template>
  <UFooter
    class="bg-primary"
    :ui="{
      container: 'px-6 py-10 lg:py-10',
      left: 'mt-0 flex-col items-start gap-3',
      center: 'hidden',
      right: 'hidden'
    }"
  >
    <template #left>
      <UiLogo inverted />
      <p class="text-sm text-navy-200">
        Projet étudiant de BUT MMI.
      </p>
    </template>
  </UFooter>
</template>
