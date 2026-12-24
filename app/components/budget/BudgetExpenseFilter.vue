<script setup lang="ts">
import type { Expense } from '#shared/types/expense'

interface FilterItem<Value> {
  label: string
  value: Value | null
}

const { expenses } = defineProps<{ expenses: Expense[], subtotalCents: number | null }>()

const filter = defineModel<ExpenseFilter>({ required: true })

// Seules les catégories et les types utilisés sont proposés
const categoryItems = computed<FilterItem<ExpenseCategory>[]>(() => [
  { label: 'Toutes les catégories', value: null },
  ...EXPENSE_CATEGORIES
    .filter(category => expenses.some(expense => expense.category === category))
    .map(category => ({ label: EXPENSE_CATEGORY_LABELS[category], value: category }))
])

const typeItems = computed<FilterItem<string>[]>(() => {
  const { category } = filter.value
  if (!category) return []

  const used = new Set(expenses.filter(expense => expense.category === category).map(({ subcategory }) => subcategory))
  if (used.size < 2) return []
  return [
    { label: 'Tous les types', value: null },
    ...Object.entries(getSubcategoryLabels(category))
      .filter(([subcategory]) => used.has(subcategory))
      .map(([value, label]) => ({ label, value }))
  ]
})
</script>

<template>
  <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div class="flex min-w-0 flex-1 gap-3">
      <USelect
        :model-value="filter.category"
        :items="categoryItems"
        size="lg"
        aria-label="Catégorie"
        class="min-w-0 flex-1 sm:max-w-56"
        @update:model-value="filter = { category: $event, subcategory: null }"
      />
      <USelect
        v-if="typeItems.length"
        :model-value="filter.subcategory"
        :items="typeItems"
        size="lg"
        aria-label="Type"
        class="min-w-0 flex-1 sm:max-w-56"
        @update:model-value="filter = { ...filter, subcategory: $event }"
      />
    </div>
    <p
      v-if="subtotalCents !== null"
      class="shrink-0"
    >
      Sous-total&nbsp;: <span class="font-semibold text-highlighted tabular-nums">{{ formatEuros(subtotalCents) }}</span>
    </p>
  </div>
</template>
