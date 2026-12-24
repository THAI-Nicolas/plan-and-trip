<script setup lang="ts">
import type { Expense, ExpenseInput } from '#shared/types/expense'

useHead({ title: 'Budget du voyage' })

const { data: trip } = useTrip()
const { data: user } = useCurrentUser()
const me = computed(() => trip.value?.members.find(({ id }) => id === user.value?.id))
const { data: expenses, error, totalCents, createExpense, updateExpense, deleteExpense, setExpenseChecked } = useExpenses()
const { filter, filteredExpenses, subtotalCents, isVisible, resetFilter } = useExpenseFilter(expenses)
const itineraryItems = useItineraryItems()

const isAdding = ref(false)
const { item: editedExpense, isOpen: isEditing, open: openEditing } = usePanel<Expense>()
const { item: deletedExpense, isOpen: isDeleting, open: openDeletion } = usePanel<Expense>()

const toast = useToast()

const title = computed(() => {
  const count = filteredExpenses.value?.length
  if (!count) return 'Dépenses'
  return count > 1 ? `${count} dépenses` : '1 dépense'
})

async function onAdd(input: ExpenseInput) {
  await createExpense(input)
  // Sinon, la dépense ajoutée serait cachée par le filtre
  if (!isVisible(input)) resetFilter()
}

async function onToggle(expense: Expense, isChecked: boolean) {
  try {
    await setExpenseChecked(expense, isChecked)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}
</script>

<template>
  <div
    v-if="trip && me"
    class="flex max-w-2xl flex-col gap-8"
  >
    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Ton budget ne s'affiche pas. Recharge la page."
    />
    <template v-else>
      <BudgetTotal
        :total-cents="totalCents"
        :color="me.color"
        :is-group="trip.members.length > 1"
      />
      <section class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h2 aria-live="polite">
            {{ title }}
          </h2>
          <UButton
            v-if="expenses?.length"
            size="lg"
            label="Ajouter une dépense"
            @click="isAdding = true"
          />
        </div>
        <BudgetExpenseFilter
          v-if="expenses && expenses.length > 1"
          v-model="filter"
          :expenses="expenses"
          :subtotal-cents="subtotalCents"
        />
        <UEmpty
          v-if="expenses?.length === 0"
          title="Pas encore de dépense."
          :actions="[{ label: 'Ajouter une dépense', size: 'lg', onClick: () => { isAdding = true } }]"
        />
        <BudgetExpenseList
          v-else
          :expenses="filteredExpenses"
          :itinerary-items="itineraryItems"
          @toggle="onToggle"
          @edit="openEditing"
          @delete="openDeletion"
        />
      </section>

      <BudgetExpenseSlideover
        v-model:open="isAdding"
        :itinerary-items="itineraryItems"
        :save="onAdd"
      />
      <BudgetExpenseSlideover
        v-if="editedExpense"
        v-model:open="isEditing"
        :expense="editedExpense"
        :itinerary-items="itineraryItems"
        :save="(input: ExpenseInput) => updateExpense(editedExpense!, input)"
      />
      <BudgetExpenseDeleteModal
        v-if="deletedExpense"
        v-model:open="isDeleting"
        :expense="deletedExpense"
        :remove="deleteExpense"
      />
    </template>
  </div>
</template>
