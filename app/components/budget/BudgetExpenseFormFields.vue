<script setup lang="ts">
import type { ExpenseForm } from '#shared/types/expense'
import { EXPENSE_ADDRESS_MAX_LENGTH, EXPENSE_LABEL_MAX_LENGTH, EXPENSE_NOTES_MAX_LENGTH, EXPENSE_REFERENCE_MAX_LENGTH } from '#shared/schemas/expense'

defineProps<{ itineraryItems: ItineraryItem[] }>()

const form = defineModel<ExpenseForm>({ required: true })

const categoryItems = EXPENSE_CATEGORIES.map(category => ({ label: EXPENSE_CATEGORY_LABELS[category], value: category, icon: EXPENSE_ICONS[category] }))

const typeItems = computed(() => {
  const types = Object.entries(form.value.category ? getSubcategoryLabels(form.value.category) : {})
  if (!types.length) return []
  return [{ label: 'Non précisé', value: null }, ...types.map(([value, label]) => ({ label, value }))]
})
</script>

<template>
  <div class="flex flex-col gap-6">
    <UFormField
      name="label"
      label="Nom"
      :hint="getLengthHint(form.label, EXPENSE_LABEL_MAX_LENGTH)"
      size="lg"
    >
      <UInput
        v-model="form.label"
        autocomplete="off"
        autofocus
        class="w-full"
      />
    </UFormField>
    <UFormField
      name="amountCents"
      label="Montant"
      size="lg"
    >
      <UiEurosInput v-model="form.amountCents" />
    </UFormField>
    <UFormField
      name="category"
      label="Catégorie"
      size="lg"
    >
      <USelect
        v-model="form.category"
        :items="categoryItems"
        :icon="form.category && EXPENSE_ICONS[form.category]"
        placeholder="Choisir"
        class="w-full"
        @update:model-value="form.subcategory = null"
      />
    </UFormField>
    <UFormField
      v-if="typeItems.length"
      name="subcategory"
      label="Type"
      hint="Facultatif"
      size="lg"
    >
      <USelect
        v-model="form.subcategory"
        :items="typeItems"
        class="w-full"
      />
    </UFormField>
    <UFormField
      name="spentOn"
      label="Date"
      hint="Facultatif"
      size="lg"
    >
      <UInput
        v-model.nullable="form.spentOn"
        type="date"
        class="w-full"
      />
    </UFormField>
    <UFormField
      v-if="itineraryItems.length"
      name="linkedItem"
      label="Élément de l'itinéraire"
      hint="Facultatif"
      size="lg"
    >
      <BudgetLinkedItemSelect
        v-model="form.linkedItem"
        :items="itineraryItems"
      />
    </UFormField>

    <UFormField
      name="bookingReference"
      label="Référence de réservation"
      :hint="getLengthHint(form.bookingReference, EXPENSE_REFERENCE_MAX_LENGTH) ?? 'Facultatif'"
      size="lg"
    >
      <UInput
        v-model.nullable="form.bookingReference"
        autocomplete="off"
        class="w-full"
      />
    </UFormField>
    <UFormField
      name="address"
      label="Adresse"
      :hint="getLengthHint(form.address, EXPENSE_ADDRESS_MAX_LENGTH) ?? 'Facultatif'"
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
      :hint="getLengthHint(form.notes, EXPENSE_NOTES_MAX_LENGTH) ?? 'Facultatif'"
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
