import type { Expense } from '#shared/types/expense'

export function useExpenses() {
  const path = `/api/trips/${useRoute().params.id}/expenses`
  const request = useFetch<Expense[]>(path, { key: path })

  const totalCents = computed(() => request.data.value?.reduce((total, { amountCents }) => total + amountCents, 0))

  return { ...request, totalCents }
}
