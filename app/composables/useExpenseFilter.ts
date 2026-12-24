import type { Expense, ExpenseInput } from '#shared/types/expense'

export interface ExpenseFilter {
  category: ExpenseCategory | null
  subcategory: string | null
}

export function useExpenseFilter(expenses: Ref<Expense[] | undefined>) {
  const filter = ref<ExpenseFilter>({ category: null, subcategory: null })

  const isVisible = ({ category, subcategory }: Pick<ExpenseInput, 'category' | 'subcategory'>) =>
    (!filter.value.category || category === filter.value.category)
    && (!filter.value.subcategory || subcategory === filter.value.subcategory)

  const filteredExpenses = computed(() => expenses.value?.filter(isVisible))
  // Sans filtre, ce serait le total déjà affiché en haut de la page
  const subtotalCents = computed(() => filter.value.category && filteredExpenses.value ? sumExpenses(filteredExpenses.value) : null)

  function resetFilter() {
    filter.value = { category: null, subcategory: null }
  }

  // Une dépense modifiée ou supprimée peut vider la liste filtrée : le choix n'existe alors plus dans le menu
  watch(filteredExpenses, (visible) => {
    if (visible?.length === 0) resetFilter()
  })

  return { filter, filteredExpenses, subtotalCents, isVisible, resetFilter }
}
