<script setup lang="ts">
import type { Expense, ExpenseForm, ExpenseInput } from '#shared/types/expense'
import { expenseSchema } from '#shared/schemas/expense'

const { expense } = defineProps<{
  expense?: Expense
  itineraryItems: ItineraryItem[]
  save: (input: ExpenseInput) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

const texts = computed(() => expense
  ? { title: 'Modifier la dépense', submitLabel: 'Enregistrer', successMessage: 'Dépense enregistrée.' }
  : { title: 'Ajouter une dépense', submitLabel: 'Ajouter la dépense', successMessage: 'Dépense ajoutée.' })

function createForm(): ExpenseForm {
  if (expense) return { ...expense }

  return {
    label: '',
    amountCents: null,
    category: undefined,
    subcategory: null,
    spentOn: null,
    linkedItem: null,
    bookingReference: null,
    address: null,
    notes: null
  }
}

const state = ref(createForm())

watch(isOpen, (open) => {
  if (open) state.value = createForm()
})
</script>

<template>
  <UiFormSlideover
    v-model:open="isOpen"
    v-bind="texts"
    :schema="expenseSchema"
    :state="state"
    :save="save"
  >
    <BudgetExpenseFormFields
      v-model="state"
      :itinerary-items="itineraryItems"
    />
  </UiFormSlideover>
</template>
