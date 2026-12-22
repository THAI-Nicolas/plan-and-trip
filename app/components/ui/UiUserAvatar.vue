<script setup lang="ts">
import type { UserIdentity } from '#shared/types/auth'
import type { AvatarProps } from '@nuxt/ui'

const { user } = defineProps<{ user: UserIdentity, size?: AvatarProps['size'] }>()

// Le fond et la bordure ont la même couleur : disque plein sans photo, anneau autour de la photo
const COLOR_CLASSES: Record<UserColor, string> = {
  blue: 'border-person-blue bg-person-blue text-white',
  yellow: 'border-person-yellow bg-person-yellow text-highlighted',
  green: 'border-person-green bg-person-green text-white',
  pink: 'border-person-pink bg-person-pink text-highlighted'
}

const initial = computed(() => [...user.displayName][0]?.toUpperCase())
</script>

<template>
  <UAvatar
    :src="getAvatarUrl(user.avatarFilename)"
    :alt="user.displayName"
    :text="initial"
    :size="size"
    class="border-3"
    :class="COLOR_CLASSES[user.color]"
    :ui="{ fallback: 'text-inherit' }"
  />
</template>
