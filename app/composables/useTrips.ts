import type { TripInput } from '#shared/types/trip'

export function useTrips() {
  const request = useFetch('/api/trips', { key: 'trips' })
  const { data: user } = useCurrentUser()

  // Seuls les voyages dont on est propriétaire comptent dans la limite du plan
  const tripLimit = computed(() => user.value ? PLAN_TRIP_LIMITS[user.value.plan] : Infinity)
  const ownedCount = computed(() => request.data.value?.filter(trip => trip.role === 'owner').length ?? 0)

  async function createTrip(input: TripInput) {
    await $fetch('/api/trips', { method: 'POST', body: input })
    await request.refresh()
  }

  return { ...request, tripLimit, ownedCount, createTrip }
}
