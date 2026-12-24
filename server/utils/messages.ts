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

export async function deleteMessage(tripId: string, messageId: string | undefined, userId: string, role: TripRole) {
  const [message] = messageId
    ? await sql<{ authorId: string, authorRole: TripRole | null }[]>`
        SELECT author_id, role AS author_role
        FROM messages
        LEFT JOIN trip_members ON trip_members.trip_id = messages.trip_id AND user_id = author_id
        WHERE id = ${messageId} AND messages.trip_id = ${tripId}
      `
    : []

  if (!messageId || !message) throw createError({ statusCode: 404, message: 'Ce message n\'existe plus.' })
  if (!canDeleteMessage(role, message.authorId === userId, message.authorRole)) throw createRoleError()

  await sql`DELETE FROM messages WHERE id = ${messageId}`
}
