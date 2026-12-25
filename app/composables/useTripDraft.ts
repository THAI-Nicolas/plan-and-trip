import type { TripDraft } from '#shared/types/trip'

const createEmptyDraft = (): TripDraft => ({ name: '', cover: 'default', startsOn: null, steps: [] })

// Le voyage en cours de création. Il reste en mémoire si on quitte la page par erreur
export function useTripDraft() {
  const draft = useState('trip-draft', createEmptyDraft)

  const stays = computed(() => draft.value.startsOn
    ? getStays(draft.value.startsOn, draft.value.steps.map(({ nights }) => nights))
    : [])

  function resetDraft() {
    draft.value = createEmptyDraft()
  }

  return { draft, stays, resetDraft }
}
