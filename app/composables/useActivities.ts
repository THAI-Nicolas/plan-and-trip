import type { Activity, ActivityInput } from '#shared/types/activity'

export function useActivities() {
  const path = `/api/trips/${useRoute().params.id}/activities`
  const request = useFetch<Activity[]>(path, { key: path })

  async function createActivity(input: ActivityInput) {
    await $fetch(path, { method: 'POST', body: input })
    await request.refresh()
  }

  return { ...request, createActivity }
}
