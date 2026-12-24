import type { Transport, TransportInput } from '#shared/types/transport'

export function useTransports() {
  const path = `/api/trips/${useRoute().params.id}/transports`
  const request = useFetch<Transport[]>(path, { key: path })

  async function createTransport(input: TransportInput) {
    await $fetch(path, { method: 'POST', body: input })
    await request.refresh()
  }

  async function updateTransport({ id, version }: Transport, input: TransportInput) {
    await $fetch(`${path}/${id}`, { method: 'PATCH', body: { ...input, version } })
    await request.refresh()
  }

  async function deleteTransport({ id }: Transport) {
    await $fetch(`${path}/${id}`, { method: 'DELETE' })
    await request.refresh()
  }

  return { ...request, createTransport, updateTransport, deleteTransport }
}
