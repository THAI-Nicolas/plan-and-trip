<script setup lang="ts">
const AMOUNT_CENTS = 11200
const PAYER_ID = 'karim'

const people = Object.entries(DEMO_MEMBERS).map(([id, member]) => ({ id, ...member }))
const participantIds = ref(people.map(person => person.id))

const shares = computed(() => new Map(
  splitExpense(AMOUNT_CENTS, participantIds.value, PAYER_ID).map(({ id, shareCents }) => [id, formatEuros(shareCents)])
))
// Lu par les lecteurs d'écran après chaque changement
const summary = computed(() => people
  .filter(person => shares.value.has(person.id))
  .map(person => `${person.displayName} ${shares.value.get(person.id)}`)
  .join(', '))

// Il reste toujours au moins une personne
const isLast = (id: string) => participantIds.value.length === 1 && shares.value.has(id)

function toggle(id: string) {
  if (isLast(id)) return
  // Repart de la liste complète pour garder l'ordre des personnes
  participantIds.value = people
    .map(person => person.id)
    .filter(other => shares.value.has(other) !== (other === id))
}
</script>

<template>
  <section aria-labelledby="partage">
    <div class="grid items-end gap-8 px-6 pt-20 pb-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:px-10 lg:pt-28 lg:pb-12">
      <p class="-ml-[0.04em] font-display text-[clamp(5.5rem,30vw,12rem)] leading-[0.82] font-bold tracking-tighter whitespace-nowrap text-highlighted lg:text-[clamp(10rem,17vw,16.5rem)]">
        {{ formatEuros(AMOUNT_CENTS) }}
      </p>
      <div>
        <h2
          id="partage"
          class="text-3xl leading-none sm:text-5xl sm:leading-none"
        >
          Partage chaque dépense
        </h2>
        <p class="mt-4 max-w-md text-lg leading-snug text-balance lg:text-xl lg:leading-snug">
          Dîner à Gênes, payé par Karim. Retire quelqu'un, les parts se recalculent.
        </p>
      </div>
    </div>

    <div
      role="group"
      aria-label="Participants au dîner"
      class="flex h-120 flex-col lg:h-108 lg:flex-row"
    >
      <button
        v-for="person in people"
        :key="person.id"
        type="button"
        :aria-pressed="shares.has(person.id)"
        :aria-disabled="isLast(person.id)"
        class="flex min-h-0 min-w-0 items-center gap-4 overflow-hidden px-6 text-left whitespace-nowrap transition-[flex-grow,flex-basis,background-color] duration-500 ease-out outline-current focus-visible:outline-3 focus-visible:-outline-offset-8 motion-reduce:transition-none lg:flex-col lg:items-stretch lg:justify-between lg:py-6 lg:first:pl-10"
        :class="shares.has(person.id)
          ? ['grow basis-0', USER_COLOR_CLASSES[person.color], isLast(person.id) && 'cursor-default']
          : 'grow-0 basis-16 bg-elevated text-default hover:bg-accented lg:basis-36'"
        @click="toggle(person.id)"
      >
        <span class="flex items-center gap-3 text-xl font-semibold lg:justify-between lg:gap-2">
          {{ person.displayName }}
          <UIcon
            :name="shares.has(person.id) ? 'i-lucide-check' : 'i-lucide-plus'"
            class="size-5 shrink-0"
          />
        </span>
        <span
          v-if="shares.has(person.id)"
          class="ml-auto font-display text-5xl leading-none font-bold tracking-tighter lg:ml-0 lg:text-[clamp(2.75rem,5.6vw,5.5rem)] lg:leading-[0.9]"
        >{{ shares.get(person.id) }}</span>
      </button>
    </div>

    <p
      aria-live="polite"
      class="sr-only"
    >
      {{ summary }}
    </p>
  </section>
</template>
