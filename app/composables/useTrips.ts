import type { InvitationCodeInput } from '#shared/types/invitation'
import type { TripCreateInput } from '#shared/types/trip'

export function useTrips() {
  const request = useFetch('/api/trips', { key: 'trips' })
  const { data: user } = useCurrentUser()

  // Seuls les voyages dont on est propriétaire comptent dans la limite du plan
  const tripLimit = computed(() => user.value ? PLAN_TRIP_LIMITS[user.value.plan] : Infinity)
  const ownedCount = computed(() => request.data.value?.filter(trip => trip.role === 'owner').length ?? 0)
  const isLimitReached = computed(() => ownedCount.value >= tripLimit.value)

  function createTrip(input: TripCreateInput) {
    return $fetch('/api/trips', { method: 'POST', body: input })
  }

  function joinTrip({ code }: InvitationCodeInput) {
    return $fetch<{ tripId: string }>(`/api/invitations/${code}/join`, { method: 'POST' })
  }

  return { ...request, tripLimit, ownedCount, isLimitReached, createTrip, joinTrip }
}
