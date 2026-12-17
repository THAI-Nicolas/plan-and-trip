<script setup lang="ts">
import map from '~/assets/img/landing/map.svg'

// Côté de l'épingle où le nom reste lisible
const LABEL_CLASSES = [
  'left-6 -translate-y-1/2',
  'left-6 -translate-y-1/2',
  'right-6 -translate-y-1/2',
  'top-5 -translate-x-1/2'
]
</script>

<template>
  <div class="relative overflow-hidden bg-lagoon-200">
    <div class="absolute top-0 left-1/2 aspect-5/4 w-full min-w-120 -translate-x-1/2">
      <!-- Le dessin déborde du cadre pour remplir la hauteur, et s'estompe en bas sur tablette -->
      <img
        :src="map"
        alt=""
        loading="lazy"
        class="absolute -top-1/4 -left-1/2 w-[200%] max-w-none mask-b-from-90%"
      >
      <div
        v-for="(step, i) in DEMO_TRIP.steps"
        :key="step.place"
        :style="step.position"
        class="absolute"
      >
        <span class="absolute flex size-8 -translate-1/2 items-center justify-center rounded-full bg-primary text-sm font-bold text-white ring-3 ring-white">{{ i + 1 }}</span>
        <span
          class="absolute rounded-sm bg-white px-1.5 py-0.5 text-sm font-semibold text-highlighted"
          :class="LABEL_CLASSES[i]"
        >{{ step.place }}</span>
      </div>
    </div>
  </div>
</template>
