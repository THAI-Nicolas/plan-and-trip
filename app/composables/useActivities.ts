import type { Activity } from '#shared/types/activity'

export function useActivities() {
  const path = `/api/trips/${useRoute().params.id}/activities`

  return useFetch<Activity[]>(path, { key: path })
}
