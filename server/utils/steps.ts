import type { H3Event } from 'h3'
import type { TransactionSql } from 'postgres'
import type { LinkedTransport, Step, StepInput, StepLinkedItems, StepOrderInput, StepUpdateInput } from '#shared/types/step'
import findTimezone from '@photostructure/tz-lookup'

const stepColumns = sql`
  id, position, place_name, country, latitude, longitude, timezone, arrival_at, departure_at, has_arrival_time, has_departure_time, notes, version
`

export function createStepNotFoundError() {
  return createError({ statusCode: 404, message: 'Cette étape n\'existe plus. Recharge la page.' })
}

export function readStepId(event: H3Event) {
  const stepId = readUuidParam(event, 'stepId')
  if (!stepId) throw createStepNotFoundError()
  return stepId
}

// Le voyage reste verrouillé jusqu'à la fin de la transaction : un seul membre à la fois change les positions
const lockPositions = (tx: TransactionSql, tripId: string) => tx`SELECT id FROM trips WHERE id = ${tripId} FOR UPDATE`

export function getSteps(tripId: string) {
  return sql<Step<Date>[]>`
    SELECT ${stepColumns}
    FROM steps
    WHERE trip_id = ${tripId}
    ORDER BY position
  `
}

// Ajoute l'étape à la fin. Dans un voyage déjà ouvert à d'autres membres, verrouiller les positions avant
export async function insertStep(tx: TransactionSql, tripId: string, { place, arrivalAt, departureAt, notes }: StepInput) {
  const { name, country, latitude, longitude } = place
  const timezone = findTimezone(latitude, longitude)

  const [step] = await tx<[Step<Date>]>`
    INSERT INTO steps (trip_id, position, place_name, country, latitude, longitude, timezone, arrival_at, departure_at, has_arrival_time, has_departure_time, notes)
    SELECT
      ${tripId}, coalesce(max(position), 0) + 1, ${name}, ${country}, ${latitude}, ${longitude}, ${timezone},
      ${arrivalAt && toStepStart(arrivalAt)}::timestamp AT TIME ZONE ${timezone},
      ${departureAt && toStepEnd(departureAt)}::timestamp AT TIME ZONE ${timezone},
      ${!arrivalAt || hasTime(arrivalAt)}, ${!departureAt || hasTime(departureAt)}, ${notes}
    FROM steps
    WHERE trip_id = ${tripId}
    RETURNING ${stepColumns}
  `
  return step
}

export function createStep(tripId: string, input: StepInput) {
  return sql.begin(async (tx) => {
    await lockPositions(tx, tripId)
    return insertStep(tx, tripId, input)
  })
}

export function updateStep(tripId: string, stepId: string, { place, arrivalAt, departureAt, notes, version }: StepUpdateInput) {
  const { name, country, latitude, longitude } = place
  const timezone = findTimezone(latitude, longitude)

  return sql.begin(async (tx) => {
    const [current] = await tx<Pick<Step, 'timezone' | 'version'>[]>`
      SELECT timezone, version
      FROM steps
      WHERE id = ${stepId} AND trip_id = ${tripId}
      FOR UPDATE
    `
    if (!current) throw createStepNotFoundError()
    if (current.version !== version) throw createConflictError()

    const [step] = await tx<[Step<Date>]>`
      UPDATE steps
      SET place_name = ${name},
          country = ${country},
          latitude = ${latitude},
          longitude = ${longitude},
          timezone = ${timezone},
          arrival_at = ${arrivalAt && toStepStart(arrivalAt)}::timestamp AT TIME ZONE ${timezone},
          departure_at = ${departureAt && toStepEnd(departureAt)}::timestamp AT TIME ZONE ${timezone},
          has_arrival_time = ${!arrivalAt || hasTime(arrivalAt)},
          has_departure_time = ${!departureAt || hasTime(departureAt)},
          notes = ${notes},
          version = version + 1,
          updated_at = now()
      WHERE id = ${stepId}
      RETURNING ${stepColumns}
    `
    if (current.timezone !== timezone) {
      await keepTransportLocalTimes(tx, stepId, current.timezone, timezone)
      await keepActivityLocalTimes(tx, stepId, current.timezone, timezone)
    }
    return step
  })
}

// Les transports et activités que la base supprime en même temps que l'étape
export async function getStepLinkedItems(tripId: string, stepId: string): Promise<StepLinkedItems> {
  const [transports, activities] = await Promise.all([
    sql<LinkedTransport[]>`
      SELECT transports.type, from_steps.place_name AS "from", to_steps.place_name AS "to"
      FROM transports
      JOIN steps AS from_steps ON from_steps.id = transports.from_step_id
      LEFT JOIN steps AS to_steps ON to_steps.id = transports.to_step_id
      WHERE transports.trip_id = ${tripId} AND ${stepId} IN (transports.from_step_id, transports.to_step_id)
      ORDER BY transports.departure_at, transports.created_at
    `,
    sql<{ name: string }[]>`
      SELECT name
      FROM activities
      WHERE trip_id = ${tripId} AND step_id = ${stepId}
      ORDER BY starts_at, created_at
    `
  ])
  return { transports, activities: activities.map(({ name }) => name) }
}

export async function deleteStep(tripId: string, stepId: string) {
  await sql.begin(async (tx) => {
    // Verrouillée avant tout : aucun membre ne peut la viser pendant sa suppression
    const [step] = await tx`SELECT id FROM steps WHERE id = ${stepId} AND trip_id = ${tripId} FOR UPDATE`
    if (!step) throw createStepNotFoundError()

    // La base refuse de supprimer une étape visée par le statut d'un membre
    await tx`
      UPDATE trip_members
      SET travel_status = 'none', target_step_id = NULL, status_updated_at = now()
      WHERE trip_id = ${tripId} AND target_step_id = ${stepId}
    `
    await tx`DELETE FROM steps WHERE id = ${stepId}`
  })
}

export async function reorderSteps(tripId: string, { previousIds, stepIds }: StepOrderInput) {
  await sql.begin(async (tx) => {
    await lockPositions(tx, tripId)

    const steps = await tx<{ id: string }[]>`SELECT id FROM steps WHERE trip_id = ${tripId} ORDER BY position FOR UPDATE`
    if (steps.map(({ id }) => id).join() !== previousIds.join()) throw createConflictError()

    await tx`
      UPDATE steps
      SET position = new_order.position
      FROM unnest(${stepIds}::uuid[]) WITH ORDINALITY AS new_order (id, position)
      WHERE steps.id = new_order.id
    `
  })
}
