import type { Activity, ActivityInput } from '#shared/types/activity'

export function useActivities() {
  const path = `/api/trips/${useRoute().params.id}/activities`
  const request = useFetch<Activity[]>(path, { key: path })

  async function createActivity(input: ActivityInput) {
    await $fetch(path, { method: 'POST', body: input })
    await request.refresh()
  }

  async function updateActivity({ id, version }: Activity, input: ActivityInput) {
    await $fetch(`${path}/${id}`, { method: 'PATCH', body: { ...input, version } })
    await request.refresh()
  }

  async function deleteActivity({ id }: Activity) {
    await $fetch(`${path}/${id}`, { method: 'DELETE' })
    await request.refresh()
  }

  return { ...request, createActivity, updateActivity, deleteActivity }
}
