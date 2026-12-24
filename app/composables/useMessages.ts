import type { Message, MessageInput } from '#shared/types/message'
import type { TripDetails } from '#shared/types/trip'

export function useMessages() {
  const tripPath = `/api/trips/${useRoute().params.id}`
  const path = `${tripPath}/messages`
  const { data: trip } = useTrip()
  // Dans le navigateur seulement : les heures dépendent du fuseau de la personne, inconnu du serveur
  const request = useFetch<Message[]>(path, { key: path, server: false })

  async function sendMessage(input: MessageInput) {
    await $fetch(path, { method: 'POST', body: input })
    await request.refresh()
  }

  async function deleteMessage({ id }: Message) {
    await $fetch(`${path}/${id}`, { method: 'DELETE' })
    await request.refresh()
  }

  // Sans refresh(), qui viderait la page si le réseau coupe.
  // Les membres suivent les messages : sinon, un nouveau venu serait affiché comme ancien membre.
  async function refreshThread() {
    const previousMessages = request.data.value
    const [{ members, role }, messages] = await Promise.all([$fetch<TripDetails>(tripPath), $fetch<Message[]>(path)])

    // Le reste du voyage ne change pas : sa version protège une modification en cours
    if (trip.value) trip.value = { ...trip.value, members, role }
    // Un message envoyé entre-temps rend cette lecture périmée
    if (request.data.value === previousMessages) request.data.value = messages
  }

  return { ...request, sendMessage, deleteMessage, refreshThread }
}
