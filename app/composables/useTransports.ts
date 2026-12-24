import type { Transport } from '#shared/types/transport'

export function useTransports() {
  const path = `/api/trips/${useRoute().params.id}/transports`
  return useFetch<Transport[]>(path, { key: path })
}
