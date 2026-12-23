<script setup lang="ts">
import type { UserIdentity } from '#shared/types/auth'

const { index, viewer } = defineProps<{ index: number, viewer: UserIdentity }>()
</script>

<template>
  <span
    class="flex size-8 shrink-0 items-center justify-center rounded-full font-bold"
    :class="index === DEMO_OPEN_STEP ? USER_COLOR_CLASSES[viewer.color] : 'bg-primary text-white'"
  >{{ index + 1 }}</span>
</template>
