import type { Message } from '#shared/types/message'

export interface MessageItem extends Message {
  time: string
  // Même personne que le message précédent : son nom n'est pas répété
  isFollowUp: boolean
}

export interface MessageDay {
  label: string
  messages: MessageItem[]
}

export function groupMessagesByDay(messages: Message[], timeZone: string) {
  const days: MessageDay[] = []

  for (const message of messages) {
    const label = formatRecentDay(message.sentAt, timeZone)
    if (days.at(-1)?.label !== label) days.push({ label, messages: [] })

    const dayMessages = days.at(-1)!.messages
    dayMessages.push({
      ...message,
      time: toLocalDateTime(message.sentAt, timeZone).slice(11),
      isFollowUp: dayMessages.at(-1)?.authorId === message.authorId
    })
  }
  return days
}
