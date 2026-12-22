<script setup lang="ts">
// compact : version mobile, sans les membres
const { compact = false } = defineProps<{ compact?: boolean }>()
</script>

<template>
  <div>
    <p class="-ms-1 flex items-center gap-1 font-medium text-muted">
      <UIcon
        name="i-lucide-chevron-left"
        class="size-5"
      />
      Mes voyages
    </p>
    <div class="mt-2 flex items-center justify-between gap-4">
      <div class="min-w-0">
        <p
          class="font-display leading-tight font-bold tracking-tight text-highlighted"
          :class="compact ? 'text-2xl' : 'text-4xl'"
        >
          {{ DEMO_TRIP.name }}
        </p>
        <p class="text-muted">
          {{ DEMO_TRIP.dates }}
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-4">
        <UAvatarGroup v-if="!compact">
          <UiUserAvatar
            v-for="member in DEMO_MEMBERS"
            :key="member.displayName"
            :user="member"
          />
        </UAvatarGroup>
        <span class="flex size-10 items-center justify-center rounded-full border border-accented">
          <UIcon
            name="i-lucide-settings"
            class="size-5"
          />
        </span>
      </div>
    </div>
  </div>
</template>
