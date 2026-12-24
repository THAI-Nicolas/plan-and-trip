import type { Message, MessageInput } from '#shared/types/message'

export function useMessages() {
  const path = `/api/trips/${useRoute().params.id}/messages`
  // Dans le navigateur seulement : les heures dépendent du fuseau de la personne, inconnu du serveur
  const request = useFetch<Message[]>(path, { key: path, server: false })

  async function sendMessage(input: MessageInput) {
    await $fetch(path, { method: 'POST', body: input })
    await request.refresh()
  }

  return { ...request, sendMessage }
}
