<script setup lang="ts">
const { limitCents, totalCents } = defineProps<{ limitCents: number, totalCents: number }>()
defineEmits<{ edit: [] }>()

const isOver = computed(() => totalCents > limitCents)

const status = computed(() => {
  if (isOver.value) return `${formatEuros(totalCents - limitCents)} au-dessus du plafond`
  if (totalCents === limitCents) return 'Plafond atteint'
  return `Il te reste ${formatEuros(limitCents - totalCents)}`
})
</script>

<template>
  <div class="flex flex-col gap-3">
    <!-- Cachée aux lecteurs d'écran : le texte dit la même chose -->
    <UProgress
      :model-value="Math.min(totalCents, limitCents)"
      :max="limitCents"
      :color="isOver ? 'error' : 'primary'"
      size="xl"
      aria-hidden="true"
    />
    <div class="flex flex-wrap items-center justify-between gap-x-4">
      <p
        class="font-semibold"
        :class="isOver ? 'text-error' : 'text-highlighted'"
      >
        {{ status }}
      </p>
      <div class="flex items-center gap-1">
        <p>Plafond&nbsp;: {{ formatEuros(limitCents) }}</p>
        <UTooltip text="Modifier le plafond">
          <UButton
            icon="i-lucide-pencil"
            color="neutral"
            variant="ghost"
            aria-label="Modifier le plafond"
            @click="$emit('edit')"
          />
        </UTooltip>
      </div>
    </div>
  </div>
</template>
