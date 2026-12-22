<script setup lang="ts">
// Provisoire : à remplacer par le vrai écran de l'application quand il sera terminé
const TABS = ['Itinéraire', 'Budget', 'Notes', 'Groupe']
</script>

<template>
  <div
    role="img"
    aria-label="Aperçu d'un voyage en Italie, avec ses étapes et la carte"
    class="flex flex-col overflow-hidden rounded-t-2xl bg-default text-left shadow-2xl ring-8 ring-white/25"
  >
    <div class="flex items-center justify-between gap-4 px-5 pt-5 sm:px-7 sm:pt-6">
      <div>
        <p class="font-display text-xl font-bold text-highlighted sm:text-2xl">
          {{ DEMO_TRIP.name }}
        </p>
        <p class="text-sm text-muted">
          {{ DEMO_TRIP.dates }}
        </p>
      </div>
      <UAvatarGroup>
        <UAvatar
          v-for="member in DEMO_TRIP.members"
          :key="member"
          :alt="member"
          class="bg-lagoon-100"
          :ui="{ fallback: 'text-secondary font-semibold' }"
        />
      </UAvatarGroup>
    </div>
    <ul class="mt-4 flex gap-6 border-b border-default px-5 text-sm sm:gap-8 sm:px-7">
      <li
        v-for="(tab, i) in TABS"
        :key="tab"
        class="-mb-px border-b-2 pb-3"
        :class="i === 0 ? 'border-secondary font-semibold text-secondary' : 'border-transparent text-muted'"
      >
        {{ tab }}
      </li>
    </ul>
    <div class="grid min-h-0 flex-1 sm:grid-cols-[20rem_1fr]">
      <ol class="flex flex-col p-5 sm:p-7">
        <li
          v-for="(step, i) in DEMO_TRIP.steps"
          :key="step.place"
          class="relative flex gap-4 pb-5 last:pb-0"
        >
          <span
            v-if="step.train"
            class="absolute top-8 bottom-0 left-4 w-0.5 -translate-x-1/2 bg-secondary/30"
          />
          <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{{ i + 1 }}</span>
          <div class="min-w-0">
            <p class="font-semibold text-highlighted">
              {{ step.place }}
            </p>
            <p class="text-sm text-muted">
              {{ step.dates }}
            </p>
            <p
              v-if="step.train"
              class="mt-2 flex items-center gap-2 text-sm font-medium text-secondary"
            >
              <UIcon
                name="i-lucide-train-front"
                class="size-4"
              />
              Train, {{ step.train }}
            </p>
          </div>
        </li>
      </ol>
      <LandingAppMap class="hidden border-l border-default sm:block" />
    </div>
  </div>
</template>
