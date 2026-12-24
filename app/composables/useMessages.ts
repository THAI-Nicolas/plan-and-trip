import type { Message } from '#shared/types/message'

export function useMessages() {
  const path = `/api/trips/${useRoute().params.id}/messages`
  // Dans le navigateur seulement : les heures dépendent du fuseau de la personne, inconnu du serveur
  return useFetch<Message[]>(path, { key: path, server: false })
}
