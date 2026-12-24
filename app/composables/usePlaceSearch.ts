import type { Place } from '#shared/types/place'
import { PLACE_SEARCH_MIN_LENGTH } from '#shared/schemas/place'

const TYPING_PAUSE_MS = 300

export function usePlaceSearch() {
  const query = ref('')
  const places = ref<Place[]>([])
  const isSearching = ref(false)
  const errorMessage = ref('')

  async function search(q: string, signal: AbortSignal) {
    try {
      places.value = await $fetch('/api/geocode', { query: { q }, signal })
    } catch (error) {
      if (signal.aborted) return
      errorMessage.value = getApiErrorMessage(error)
    }
    isSearching.value = false
  }

  watch(query, (text, _previousText, onCleanup) => {
    const q = text.trim()
    places.value = []
    errorMessage.value = ''
    isSearching.value = q.length >= PLACE_SEARCH_MIN_LENGTH
    if (!isSearching.value) return

    // Une nouvelle lettre annule la recherche précédente, dont la réponse pourrait arriver en dernier
    const controller = new AbortController()
    const timer = setTimeout(() => search(q, controller.signal), TYPING_PAUSE_MS)
    onCleanup(() => {
      clearTimeout(timer)
      controller.abort()
    })
  })

  return { query, places, isSearching, errorMessage }
}
