<script setup lang="ts">
import type { ActivityForm } from '#shared/types/activity'
import type { Step } from '#shared/types/step'
import { ACTIVITY_ADDRESS_MAX_LENGTH, ACTIVITY_NAME_MAX_LENGTH, ACTIVITY_NOTES_MAX_LENGTH } from '#shared/schemas/activity'

const { steps } = defineProps<{ steps: Step[] }>()

const form = defineModel<ActivityForm>({ required: true })

const categoryItems = ACTIVITY_CATEGORIES.map(category => ({ label: ACTIVITY_CATEGORY_LABELS[category], value: category, icon: ACTIVITY_ICONS[category] }))
const stepItems = computed(() => getStepItems(steps))
</script>

<template>
  <div class="flex flex-col gap-6">
    <UFormField
      name="name"
      label="Nom"
      :hint="getLengthHint(form.name, ACTIVITY_NAME_MAX_LENGTH)"
      size="lg"
    >
      <UInput
        v-model="form.name"
        autocomplete="off"
        autofocus
        class="w-full"
      />
    </UFormField>
    <UFormField
      name="category"
      label="Catégorie"
      size="lg"
    >
      <USelect
        v-model="form.category"
        :items="categoryItems"
        :icon="form.category && ACTIVITY_ICONS[form.category]"
        placeholder="Choisir"
        class="w-full"
      />
    </UFormField>
    <UFormField
      name="stepId"
      label="Étape"
      size="lg"
    >
      <USelect
        v-model="form.stepId"
        :items="stepItems"
        class="w-full"
      />
    </UFormField>

    <ItineraryDateTimeFields
      v-model="form.startsAt"
      name="startsAt"
      label="Début"
      time-label="Heure de début sur place"
    />
    <ItineraryDateTimeFields
      v-model="form.endsAt"
      name="endsAt"
      label="Fin"
      time-label="Heure de fin sur place"
    />

    <UFormField
      name="address"
      label="Adresse"
      :hint="getLengthHint(form.address, ACTIVITY_ADDRESS_MAX_LENGTH) ?? 'Facultatif'"
      size="lg"
    >
      <UInput
        v-model.nullable="form.address"
        autocomplete="off"
        class="w-full"
      />
    </UFormField>
    <UFormField
      name="notes"
      label="Notes"
      :hint="getLengthHint(form.notes, ACTIVITY_NOTES_MAX_LENGTH) ?? 'Facultatif'"
      size="lg"
    >
      <UTextarea
        v-model.nullable="form.notes"
        autocomplete="off"
        :rows="3"
        autoresize
        :maxrows="10"
        class="w-full"
      />
    </UFormField>
  </div>
</template>
