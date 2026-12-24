import type { Step, StepInput, StepLinkedItems } from '#shared/types/step'

export function useSteps() {
  const tripPath = `/api/trips/${useRoute().params.id}`
  const path = `${tripPath}/steps`
  const request = useFetch<Step[]>(path, { key: path })

  // Les dates du voyage, affichées dans l'en-tête, viennent des étapes
  const refreshStepsAndTrip = () => refreshNuxtData([path, tripPath])

  async function createStep(input: StepInput) {
    await $fetch(path, { method: 'POST', body: input })
    await refreshStepsAndTrip()
  }

  async function updateStep({ id, version }: Step, input: StepInput) {
    await $fetch(`${path}/${id}`, { method: 'PATCH', body: { ...input, version } })
    await refreshStepsAndTrip()
  }

  const loadLinkedItems = ({ id }: Step) => $fetch<StepLinkedItems>(`${path}/${id}/linked-items`)

  async function deleteStep({ id }: Step) {
    await $fetch(`${path}/${id}`, { method: 'DELETE' })
    await refreshStepsAndTrip()
  }

  return { ...request, createStep, updateStep, loadLinkedItems, deleteStep }
}
