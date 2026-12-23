<script setup lang="ts">
import type { UserIdentity } from '#shared/types/auth'
import map from '~/assets/img/landing/map.svg'

const { viewer } = defineProps<{ viewer: UserIdentity }>()

const route = DEMO_TRIP.steps.map(({ position }) => `${position.x},${position.y}`).join(' ')
</script>

<template>
  <div class="@container relative overflow-hidden bg-ink-200">
    <!-- Le dessin déborde du cadre, centré sur le voyage. Sur ordinateur, il est décalé car le téléphone couvre la droite -->
    <div class="absolute top-1/2 left-[45%] w-[max(140cqw,57rem)] -translate-x-[48.5%] -translate-y-[54%] lg:left-[31%]">
      <img
        :src="map"
        alt=""
        width="2000"
        height="1200"
        loading="lazy"
        class="w-full"
      >
      <svg
        viewBox="0 0 2000 1200"
        fill="none"
        aria-hidden="true"
        class="absolute inset-0 size-full stroke-primary stroke-2"
      >
        <polyline :points="route" />
      </svg>
      <div
        v-for="(step, i) in DEMO_TRIP.steps"
        :key="step.place"
        :style="{ left: `${step.position.x / 20}%`, top: `${step.position.y / 12}%` }"
        class="absolute flex -translate-y-1/2 items-center gap-2"
      >
        <LandingAppPin
          :index="i"
          :viewer="viewer"
          class="-ms-4 ring-3 ring-white"
        />
        <span class="font-semibold text-highlighted">{{ step.place }}</span>
      </div>
    </div>
  </div>
</template>
