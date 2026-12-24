<script setup lang="ts">
import type { RadioGroupItem } from '@nuxt/ui'

// compact : les quatre photos sur une ligne, sans leur nom écrit dessous
const { compact } = defineProps<{ compact?: boolean }>()

const cover = defineModel<TripCover>({ required: true })

const covers = TRIP_COVERS.map(value => ({ value, label: TRIP_COVER_LABELS[value] })) satisfies RadioGroupItem[]
</script>

<template>
  <UFormField name="cover">
    <URadioGroup
      v-model="cover"
      legend="Image de couverture"
      :items="covers"
      variant="card"
      indicator="hidden"
      :ui="{
        legend: 'mb-2 font-semibold text-highlighted',
        fieldset: compact ? 'grid grid-cols-4 gap-3' : 'grid grid-cols-2 gap-3',
        item: 'cursor-pointer overflow-hidden p-0 has-data-[state=checked]:ring-2 has-data-[state=checked]:ring-primary has-focus-visible:ring-offset-2',
        wrapper: 'gap-0',
        label: 'w-full'
      }"
    >
      <template #label="{ item }">
        <TripCoverImage
          :cover="item.value"
          :sizes="compact ? '9rem' : '18rem'"
          :class="compact ? 'aspect-3/2' : 'aspect-2/1 sm:aspect-3/2'"
        />
        <span :class="compact ? 'sr-only' : 'block px-2 py-2 text-sm'">{{ item.label }}</span>
      </template>
    </URadioGroup>
  </UFormField>
</template>
