import type { H3Event } from 'h3'
import { z } from 'zod'

// Comme readValidatedBody, mais avec un message lisible et le détail par champ
export async function readValidBody<T extends z.ZodType>(event: H3Event, schema: T): Promise<z.output<T>> {
  const body: unknown = await readBody(event).catch(() => null)

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw createError({
      statusCode: 400,
      message: 'La demande est illisible. Recharge la page et réessaie.'
    })
  }

  const result = schema.safeParse(body)

  if (!result.success) {
    throw createError({
      statusCode: 400,
      message: result.error.issues[0]?.message ?? 'Les informations envoyées ne sont pas valides.',
      data: z.flattenError(result.error).fieldErrors
    })
  }
  return result.data
}
