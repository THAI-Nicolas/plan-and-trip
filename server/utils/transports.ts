import type { TransactionSql } from 'postgres'
import type { Transport, TransportInput } from '#shared/types/transport'
import postgres from 'postgres'

const transportColumns = sql`
  id, type, from_step_id, to_step_id, departure_at, arrival_at, reference, notes, version
`

export function getTransports(tripId: string) {
  return sql<Transport<Date>[]>`
    SELECT ${transportColumns}
    FROM transports
    WHERE trip_id = ${tripId}
    ORDER BY departure_at, created_at
  `
}

async function getTimezones(tx: TransactionSql, tripId: string, { fromStepId, toStepId }: TransportInput) {
  // Verrouillées en lecture : une étape ne change pas de fuseau avant l'enregistrement du transport
  const steps = await tx<{ id: string, timezone: string }[]>`
    SELECT id, timezone
    FROM steps
    WHERE trip_id = ${tripId} AND id IN ${tx([fromStepId, toStepId ?? fromStepId])}
    FOR SHARE
  `
  const departure = steps.find(({ id }) => id === fromStepId)?.timezone
  const arrival = steps.find(({ id }) => id === (toStepId ?? fromStepId))?.timezone

  if (!departure || !arrival) throw createStepNotFoundError()
  return { departure, arrival }
}

// Départ et arrivée peuvent être dans deux fuseaux : seule la base compare les instants exacts
function toReadableError(error: unknown, { toStepId }: TransportInput) {
  if (!(error instanceof postgres.PostgresError) || error.constraint_name !== 'transports_dates_order') return error

  const message = toStepId ? 'L\'arrivée doit être après le départ.' : 'La fin doit être après le début.'
  return createError({ statusCode: 400, message, data: { arrivalAt: [message] } })
}

export async function createTransport(tripId: string, input: TransportInput) {
  const { type, fromStepId, toStepId, departureAt, arrivalAt, reference, notes } = input

  try {
    return await sql.begin(async (tx) => {
      const timezones = await getTimezones(tx, tripId, input)

      const [transport] = await tx<[Transport<Date>]>`
        INSERT INTO transports (trip_id, from_step_id, to_step_id, type, departure_at, arrival_at, reference, notes)
        VALUES (
          ${tripId}, ${fromStepId}, ${toStepId}, ${type},
          ${departureAt}::timestamp AT TIME ZONE ${timezones.departure},
          ${arrivalAt}::timestamp AT TIME ZONE ${timezones.arrival},
          ${reference}, ${notes}
        )
        RETURNING ${transportColumns}
      `
      return transport
    })
  } catch (error) {
    throw toReadableError(error, input)
  }
}
