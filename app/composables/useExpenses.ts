import type { Expense, ExpenseInput } from '#shared/types/expense'

export function useExpenses() {
  const path = `/api/trips/${useRoute().params.id}/expenses`
  const request = useFetch<Expense[]>(path, { key: path })

  const totalCents = computed(() => request.data.value?.reduce((total, { amountCents }) => total + amountCents, 0))

  async function createExpense(input: ExpenseInput) {
    await $fetch(path, { method: 'POST', body: input })
    await request.refresh()
  }

  async function updateExpense({ id }: Expense, input: ExpenseInput) {
    await $fetch(`${path}/${id}`, { method: 'PATCH', body: input })
    await request.refresh()
  }

  async function deleteExpense({ id }: Expense) {
    await $fetch(`${path}/${id}`, { method: 'DELETE' })
    await request.refresh()
  }

  return { ...request, totalCents, createExpense, updateExpense, deleteExpense }
}
