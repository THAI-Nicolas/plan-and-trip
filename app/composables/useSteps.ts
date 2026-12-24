import type { Step } from '#shared/types/step'

export function useSteps() {
  const path = `/api/trips/${useRoute().params.id}/steps`

  return useFetch<Step[]>(path, { key: path })
}
