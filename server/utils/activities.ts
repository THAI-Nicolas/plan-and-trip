import type { TransactionSql } from 'postgres'
import type { Activity, ActivityInput } from '#shared/types/activity'

const activityColumns = sql`
  id, step_id, name, category, starts_at, ends_at, address, notes, version
`

export function getActivities(tripId: string) {
  return sql<Activity<Date>[]>`
    SELECT ${activityColumns}
    FROM activities
    WHERE trip_id = ${tripId}
    ORDER BY starts_at, created_at
  `
}

async function getStepTimezone(tx: TransactionSql, tripId: string, stepId: string) {
  // Verrouillée en lecture : l'étape ne change pas de fuseau avant l'enregistrement de l'activité
  const [step] = await tx<{ timezone: string }[]>`
    SELECT timezone
    FROM steps
    WHERE id = ${stepId} AND trip_id = ${tripId}
    FOR SHARE
  `
  if (!step) throw createStepNotFoundError()
  return step.timezone
}

export function createActivity(tripId: string, input: ActivityInput) {
  const { stepId, name, category, startsAt, endsAt, address, notes } = input

  return sql.begin(async (tx) => {
    const timezone = await getStepTimezone(tx, tripId, stepId)

    const [activity] = await tx<[Activity<Date>]>`
      INSERT INTO activities (trip_id, step_id, name, category, starts_at, ends_at, address, notes)
      VALUES (
        ${tripId}, ${stepId}, ${name}, ${category},
        ${startsAt}::timestamp AT TIME ZONE ${timezone},
        ${endsAt}::timestamp AT TIME ZONE ${timezone},
        ${address}, ${notes}
      )
      RETURNING ${activityColumns}
    `
    return activity
  })
}

// Une visite à 10 h reste à 10 h quand son étape change de fuseau.
// Si un changement d'heure plaçait la fin avant le début, l'activité garderait ses instants d'origine.
export async function keepActivityLocalTimes(tx: TransactionSql, stepId: string, oldTimezone: string, newTimezone: string) {
  await tx`
    UPDATE activities
    SET starts_at = moved.starts_at, ends_at = moved.ends_at
    FROM (
      SELECT
        id,
        starts_at AT TIME ZONE ${oldTimezone} AT TIME ZONE ${newTimezone} AS starts_at,
        ends_at AT TIME ZONE ${oldTimezone} AT TIME ZONE ${newTimezone} AS ends_at
      FROM activities
      WHERE step_id = ${stepId}
    ) AS moved
    WHERE activities.id = moved.id AND (moved.ends_at > moved.starts_at) IS NOT FALSE
  `
}
