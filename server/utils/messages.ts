import type { Message, MessageInput } from '#shared/types/message'

export function getMessages(tripId: string) {
  return sql<Message<Date>[]>`
    SELECT messages.id, content, sent_at, author_id, display_name AS author_name
    FROM messages
    JOIN users ON users.id = author_id
    WHERE trip_id = ${tripId}
    ORDER BY sent_at, messages.id
  `
}

export async function createMessage(tripId: string, userId: string, { content }: MessageInput) {
  const [message] = await sql<[{ id: string }]>`
    INSERT INTO messages (trip_id, author_id, content)
    VALUES (${tripId}, ${userId}, ${content})
    RETURNING id
  `
  return message
}
