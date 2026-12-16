import type { TripDetails, TripInput } from '#shared/types/trip'

// Le voyage de la page affichée, partagé entre l'en-tête et les onglets
export function useTrip() {
  const path = `/api/trips/${useRoute().params.id}`
  const request = useFetch<TripDetails>(path, { key: path })

  async function updateTrip(input: TripInput) {
    const version = request.data.value?.version
    request.data.value = await $fetch<TripDetails>(path, { method: 'PATCH', body: { ...input, version } })
  }

  async function deleteTrip() {
    await $fetch(path, { method: 'DELETE' })
  }

  return { ...request, updateTrip, deleteTrip }
}
