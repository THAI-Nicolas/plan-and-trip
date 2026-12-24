import type { H3Event } from 'h3'
import type { Step, StepInput, StepUpdateInput } from '#shared/types/step'
import findTimezone from '@photostructure/tz-lookup'
import { z } from 'zod'

const stepColumns = sql`
  id, position, place_name, country, latitude, longitude, timezone, arrival_at, departure_at, notes, version
`

const createStepNotFoundError = () => createError({ statusCode: 404, message: 'Cette étape n\'existe plus.' })

export function readStepId(event: H3Event) {
  const { data: stepId } = z.uuid().safeParse(getRouterParam(event, 'stepId'))
  if (!stepId) throw createStepNotFoundError()
  return stepId
}

export function getSteps(tripId: string) {
  return sql<Step<Date>[]>`
    SELECT ${stepColumns}
    FROM steps
    WHERE trip_id = ${tripId}
    ORDER BY position
  `
}

export function createStep(tripId: string, { place, arrivalAt, departureAt, notes }: StepInput) {
  const { name, country, latitude, longitude } = place
  const timezone = findTimezone(latitude, longitude)

  return sql.begin(async (tx) => {
    // Le voyage reste verrouillé : deux ajouts simultanés n'obtiennent pas la même position
    await tx`SELECT id FROM trips WHERE id = ${tripId} FOR UPDATE`

    const [step] = await tx<[Step<Date>]>`
      INSERT INTO steps (trip_id, position, place_name, country, latitude, longitude, timezone, arrival_at, departure_at, notes)
      SELECT
        ${tripId}, coalesce(max(position), 0) + 1, ${name}, ${country}, ${latitude}, ${longitude}, ${timezone},
        ${arrivalAt}::timestamp AT TIME ZONE ${timezone},
        ${departureAt}::timestamp AT TIME ZONE ${timezone},
        ${notes}
      FROM steps
      WHERE trip_id = ${tripId}
      RETURNING ${stepColumns}
    `
    return step
  })
}

export async function updateStep(tripId: string, stepId: string, { place, arrivalAt, departureAt, notes, version }: StepUpdateInput) {
  const { name, country, latitude, longitude } = place
  const timezone = findTimezone(latitude, longitude)

  const [step] = await sql<Step<Date>[]>`
    UPDATE steps
    SET place_name = ${name},
        country = ${country},
        latitude = ${latitude},
        longitude = ${longitude},
        timezone = ${timezone},
        arrival_at = ${arrivalAt}::timestamp AT TIME ZONE ${timezone},
        departure_at = ${departureAt}::timestamp AT TIME ZONE ${timezone},
        notes = ${notes},
        version = version + 1,
        updated_at = now()
    WHERE id = ${stepId} AND trip_id = ${tripId} AND version = ${version}
    RETURNING ${stepColumns}
  `
  if (step) return step

  const [existingStep] = await sql`SELECT id FROM steps WHERE id = ${stepId} AND trip_id = ${tripId}`
  throw existingStep ? createConflictError() : createStepNotFoundError()
}
