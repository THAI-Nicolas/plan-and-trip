import type { H3Event } from 'h3'
import type { TransactionSql } from 'postgres'
import type { Transport, TransportInput, TransportUpdateInput } from '#shared/types/transport'
import postgres from 'postgres'

const transportColumns = sql`
  id, type, from_step_id, to_step_id, departure_at, arrival_at, reference, notes, version
`

function createTransportNotFoundError() {
  return createError({ statusCode: 404, message: 'Ce transport n\'existe plus. Recharge la page.' })
}

export function readTransportId(event: H3Event) {
  const transportId = readUuidParam(event, 'transportId')
  if (!transportId) throw createTransportNotFoundError()
  return transportId
}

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

export async function updateTransport(tripId: string, transportId: string, input: TransportUpdateInput) {
  const { type, fromStepId, toStepId, departureAt, arrivalAt, reference, notes, version } = input

  try {
    return await sql.begin(async (tx) => {
      const timezones = await getTimezones(tx, tripId, input)

      const [transport] = await tx<Transport<Date>[]>`
        UPDATE transports
        SET from_step_id = ${fromStepId},
            to_step_id = ${toStepId},
            type = ${type},
            departure_at = ${departureAt}::timestamp AT TIME ZONE ${timezones.departure},
            arrival_at = ${arrivalAt}::timestamp AT TIME ZONE ${timezones.arrival},
            reference = ${reference},
            notes = ${notes},
            version = version + 1,
            updated_at = now()
        WHERE id = ${transportId} AND trip_id = ${tripId} AND version = ${version}
        RETURNING ${transportColumns}
      `
      if (transport) return transport

      const [existingTransport] = await tx`SELECT id FROM transports WHERE id = ${transportId} AND trip_id = ${tripId}`
      throw existingTransport ? createConflictError() : createTransportNotFoundError()
    })
  } catch (error) {
    throw toReadableError(error, input)
  }
}

export async function deleteTransport(tripId: string, transportId: string) {
  const { count } = await sql`DELETE FROM transports WHERE id = ${transportId} AND trip_id = ${tripId}`
  if (count === 0) throw createTransportNotFoundError()
}

// Un train de 9 h 10 reste à 9 h 10 quand son étape change de fuseau.
// Un transport dont l'arrivée passerait avant le départ garde ses instants d'origine.
export async function keepTransportLocalTimes(tx: TransactionSql, stepId: string, oldTimezone: string, newTimezone: string) {
  await tx`
    UPDATE transports
    SET departure_at = moved.departure_at, arrival_at = moved.arrival_at
    FROM (
      SELECT
        id,
        CASE WHEN from_step_id = ${stepId}
          THEN departure_at AT TIME ZONE ${oldTimezone} AT TIME ZONE ${newTimezone}
          ELSE departure_at
        END AS departure_at,
        CASE WHEN coalesce(to_step_id, from_step_id) = ${stepId}
          THEN arrival_at AT TIME ZONE ${oldTimezone} AT TIME ZONE ${newTimezone}
          ELSE arrival_at
        END AS arrival_at
      FROM transports
      WHERE ${stepId} IN (from_step_id, to_step_id)
    ) AS moved
    WHERE transports.id = moved.id AND (moved.arrival_at > moved.departure_at) IS NOT FALSE
  `
}
