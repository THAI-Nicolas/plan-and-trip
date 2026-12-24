import type { Step, StepInput } from '#shared/types/step'

export function useSteps() {
  const tripPath = `/api/trips/${useRoute().params.id}`
  const path = `${tripPath}/steps`
  const request = useFetch<Step[]>(path, { key: path })

  async function createStep(input: StepInput) {
    await $fetch(path, { method: 'POST', body: input })
    // Les dates du voyage, affichées dans l'en-tête, viennent des étapes
    await refreshNuxtData([path, tripPath])
  }

  return { ...request, createStep }
}
