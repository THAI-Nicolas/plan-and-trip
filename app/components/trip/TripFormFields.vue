<script setup lang="ts">
import { TRIP_DESCRIPTION_MAX_LENGTH } from '#shared/schemas/trip'
import type { TripForm } from '#shared/types/trip'

const form = defineModel<TripForm>({ required: true })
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

    <TripCoverField v-model="form.cover" />
  </div>
</template>
