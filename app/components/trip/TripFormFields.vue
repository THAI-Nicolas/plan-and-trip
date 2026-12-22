<script setup lang="ts">
import type { RadioGroupItem } from '@nuxt/ui'
import { TRIP_DESCRIPTION_MAX_LENGTH } from '#shared/schemas/trip'
import type { TripForm } from '#shared/types/trip'

defineProps<{ autofocus?: boolean }>()

const form = defineModel<TripForm>({ required: true })

const covers = TRIP_COVERS.map(cover => ({ value: cover, label: TRIP_COVER_LABELS[cover] })) satisfies RadioGroupItem[]
</script>

<template>
  <div class="flex flex-col gap-6">
    <UFormField
      name="name"
      label="Nom"
      size="lg"
    >
      <UInput
        v-model="form.name"
        autocomplete="off"
        :autofocus="autofocus"
        placeholder="Japon au printemps"
        class="w-full"
      />
    </UFormField>

    <UFormField
      name="description"
      label="Description"
      :hint="getLengthHint(form.description, TRIP_DESCRIPTION_MAX_LENGTH) ?? 'Facultatif'"
      size="lg"
    >
      <UTextarea
        v-model.nullable="form.description"
        autocomplete="off"
        :rows="3"
        autoresize
        :maxrows="10"
        class="w-full"
      />
    </UFormField>

    <UFormField name="cover">
      <URadioGroup
        v-model="form.cover"
        legend="Image de couverture"
        :items="covers"
        variant="card"
        indicator="hidden"
        :ui="{
          legend: 'mb-2 font-semibold text-highlighted',
          fieldset: 'grid grid-cols-2 gap-3',
          item: 'cursor-pointer overflow-hidden p-0 has-data-[state=checked]:ring-2 has-data-[state=checked]:ring-primary has-focus-visible:ring-offset-2',
          wrapper: 'gap-0',
          label: 'w-full'
        }"
      >
        <template #label="{ item }">
          <TripCoverImage
            :cover="item.value"
            sizes="18rem"
            class="aspect-2/1 sm:aspect-3/2"
          />
          <span class="block px-2 py-2 text-sm">{{ item.label }}</span>
        </template>
      </URadioGroup>
    </UFormField>
  </div>
</template>
