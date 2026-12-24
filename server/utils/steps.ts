import type { Step, StepInput } from '#shared/types/step'
import findTimezone from '@photostructure/tz-lookup'

const stepColumns = sql`
  id, position, place_name, country, latitude, longitude, timezone, arrival_at, departure_at, notes, version
`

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
