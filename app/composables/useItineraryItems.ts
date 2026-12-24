import type { LinkedItem } from '#shared/types/expense'

export type ItineraryItem = LinkedItem & { name: string }

// Ce à quoi une dépense peut être liée. Vide tant que l'itinéraire charge, ou s'il ne s'affiche pas
export function useItineraryItems() {
  const { data: steps } = useSteps()
  const { data: transports } = useTransports()
  const { data: activities } = useActivities()

  return computed<ItineraryItem[]>(() => {
    if (!steps.value || !transports.value || !activities.value) return []
    const getPlaceName = (stepId: string | null) => steps.value?.find(({ id }) => id === stepId)?.placeName

    return [
      ...steps.value.map(({ id, placeName }) => ({ type: 'step' as const, id, name: placeName })),
      ...transports.value.map(({ id, type, fromStepId, toStepId }) => ({
        type: 'transport' as const,
        id,
        name: getTransportName({ type, from: getPlaceName(fromStepId) ?? '', to: getPlaceName(toStepId) })
      })),
      ...activities.value.map(({ id, name }) => ({ type: 'activity' as const, id, name }))
    ]
  })
}
