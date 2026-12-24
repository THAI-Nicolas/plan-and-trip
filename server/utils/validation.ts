import type { H3Event } from 'h3'
import { z } from 'zod'

// Comme les validations de Nitro, mais avec un message lisible et le détail par champ
function parseInput<T extends z.ZodType>(input: unknown, schema: T): z.output<T> {
  const result = schema.safeParse(input)

  if (!result.success) {
    throw createError({
      statusCode: 400,
      message: result.error.issues[0]?.message ?? 'Les informations envoyées ne sont pas valides.',
      data: z.flattenError(result.error).fieldErrors
    })
  }
  return result.data
}

export async function readValidBody<T extends z.ZodType>(event: H3Event, schema: T): Promise<z.output<T>> {
  const body: unknown = await readBody(event).catch(() => null)

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw createError({
      statusCode: 400,
      message: 'La demande est illisible. Recharge la page et réessaie.'
    })
  }

  return parseInput(body, schema)
}

// Un identifiant mal écrit compte comme absent, sinon PostgreSQL renverrait une erreur
export function readUuidParam(event: H3Event, name: string) {
  return z.uuid().safeParse(getRouterParam(event, name)).data
}

export function readValidQuery<T extends z.ZodType>(event: H3Event, schema: T) {
  return parseInput(getQuery(event), schema)
}
