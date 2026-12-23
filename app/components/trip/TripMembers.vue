<script setup lang="ts">
import type { TripMember } from '#shared/types/trip'

const { members } = defineProps<{ members: TripMember[] }>()

const names = computed(() => new Intl.ListFormat('fr').format(members.map(member => member.displayName)))
</script>

<template>
  <!-- Les photos et les initiales se lisent comme une seule image, décrite par les noms -->
  <UAvatarGroup
    :max="5"
    role="img"
    :aria-label="names"
    class="shrink-0"
  >
    <UiUserAvatar
      v-for="member in members"
      :key="member.id"
      :user="member"
    />
  </UAvatarGroup>
</template>
