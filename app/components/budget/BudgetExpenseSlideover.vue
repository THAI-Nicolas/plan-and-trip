<script setup lang="ts">
import type { ExpenseForm, ExpenseInput } from '#shared/types/expense'
import { expenseSchema } from '#shared/schemas/expense'

defineProps<{ save: (input: ExpenseInput) => Promise<void> }>()

const isOpen = defineModel<boolean>('open', { required: true })

const createForm = (): ExpenseForm => ({
  label: '',
  amountCents: null,
  category: undefined,
  subcategory: null,
  spentOn: null,
  bookingReference: null,
  address: null,
  notes: null
})

const state = ref(createForm())

watch(isOpen, (open) => {
  if (open) state.value = createForm()
})
</script>

<template>
  <UiFormSlideover
    v-model:open="isOpen"
    title="Ajouter une dépense"
    submit-label="Ajouter la dépense"
    success-message="Dépense ajoutée."
    :schema="expenseSchema"
    :state="state"
    :save="save"
  >
    <BudgetExpenseFormFields v-model="state" />
  </UiFormSlideover>
</template>
