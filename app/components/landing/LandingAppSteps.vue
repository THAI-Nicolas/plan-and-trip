<script setup lang="ts">
import type { UserIdentity } from '#shared/types/auth'

// viewer : personne connectée dans l'aperçu, sa couleur marque l'étape ouverte
const { viewer } = defineProps<{ viewer: UserIdentity }>()
</script>

<template>
  <ol>
    <li
      v-for="(step, i) in DEMO_TRIP.steps"
      :key="step.place"
    >
      <div
        class="-mx-4 flex gap-4 rounded-lg px-4 py-3"
        :class="i === DEMO_OPEN_STEP && 'bg-muted'"
      >
        <LandingAppPin
          :index="i"
          :viewer="viewer"
        />
        <div class="min-w-0 flex-1">
          <div class="flex items-baseline justify-between gap-4">
            <p class="font-display text-xl leading-snug font-semibold text-highlighted">
              {{ step.place }}
            </p>
            <p
              v-if="step.nights"
              class="text-muted"
            >
              {{ step.nights }} nuits
            </p>
          </div>
          <p class="text-muted">
            {{ step.dates }}
          </p>
          <ul
            v-if="step.activities"
            class="mt-3 border-t border-accented"
          >
            <li
              v-for="activity in step.activities"
              :key="activity.label"
              class="flex gap-5 border-b border-accented py-2"
            >
              <span class="text-muted tabular-nums">{{ activity.time }}</span>
              {{ activity.label }}
            </li>
            <li class="pt-3 pb-1 font-semibold text-highlighted">
              Ajouter une activité
            </li>
          </ul>
        </div>
      </div>
      <p
        v-if="step.transport"
        class="flex items-center gap-2 py-3 ps-12"
      >
        <UIcon
          :name="step.transport.icon"
          class="size-5 text-muted"
        />
        <span class="font-semibold text-highlighted">{{ step.transport.label }}</span>
        <span class="text-muted">{{ step.transport.duration }}</span>
        <span class="ms-auto font-semibold text-highlighted tabular-nums">{{ step.transport.time }}</span>
      </p>
    </li>
  </ol>
</template>
