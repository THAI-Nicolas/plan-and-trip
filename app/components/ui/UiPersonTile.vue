<script setup lang="ts">
import type { UserIdentity } from '#shared/types/auth'

const { member, action, dimmed = false } = defineProps<{
  member: UserIdentity
  // Ce que la personne a fait, après son prénom : « a payé »
  action: string
  dimmed?: boolean
}>()
</script>

<template>
  <!-- Caché pendant l'écran de chargement, dont les blocs viennent se poser ici -->
  <div
    :data-tile="member.color"
    class="loading:invisible flex min-w-0 flex-col justify-between gap-6 overflow-hidden px-6 py-5 transition-opacity duration-300 motion-safe:animate-reveal lg:py-6"
    :class="[USER_COLOR_CLASSES[member.color], dimmed && 'opacity-15']"
  >
    <p class="flex items-center gap-2 leading-tight font-semibold">
      <UAvatar
        :text="member.displayName.charAt(0)"
        size="sm"
        aria-hidden="true"
        class="bg-white"
        :ui="{ fallback: 'font-bold text-highlighted' }"
      />
      {{ member.displayName }} {{ action }}
    </p>
    <slot />
  </div>
</template>
