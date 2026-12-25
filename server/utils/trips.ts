import type { TripCreateInput, TripDetails, TripSummary, TripUpdateInput } from '#shared/types/trip'

const summaryColumns = sql`
  trips.id, trips.name, trips.cover, me.role,
  (
    SELECT json_agg(
      json_build_object('id', users.id, 'displayName', display_name, 'avatarFilename', avatar_filename, 'color', color, 'role', role)
      ORDER BY joined_at, users.id
    )
    FROM trip_members
    JOIN users ON users.id = user_id
    WHERE trip_id = trips.id
  ) AS members,
  first_step.starts_at, first_step.start_timezone,
  last_step.ends_at, last_step.end_timezone
`

// Les dates d'un voyage viennent de ses étapes, chacune avec son fuseau horaire
const myTrips = sql`
  trip_members AS me
  JOIN trips ON trips.id = me.trip_id
  LEFT JOIN LATERAL (
    SELECT coalesce(arrival_at, departure_at) AS starts_at, timezone AS start_timezone
    FROM steps
    WHERE trip_id = trips.id AND num_nonnulls(arrival_at, departure_at) > 0
    ORDER BY starts_at
    LIMIT 1
  ) AS first_step ON true
  LEFT JOIN LATERAL (
    SELECT coalesce(departure_at, arrival_at) AS ends_at, timezone AS end_timezone
    FROM steps
    WHERE trip_id = trips.id AND num_nonnulls(arrival_at, departure_at) > 0
    ORDER BY ends_at DESC
    LIMIT 1
  ) AS last_step ON true
`

function withTripColors<T extends TripSummary<Date>>(trip: T): T {
  return { ...trip, members: assignTripColors(trip.members) }
}

// Ordre : en cours et à venir (le plus proche d'abord), sans dates, puis passés (le plus récent d'abord)
export async function getTrips(userId: string) {
  const trips = await sql<TripSummary<Date>[]>`
    SELECT ${summaryColumns}
    FROM ${myTrips}
    WHERE me.user_id = ${userId}
    ORDER BY
      CASE WHEN ends_at < now() THEN ends_at END DESC NULLS FIRST,
      starts_at NULLS LAST,
      trips.created_at DESC
  `
  return trips.map(withTripColors)
}

export async function getTrip(tripId: string, userId: string) {
  const [trip] = await sql<TripDetails<Date>[]>`
    SELECT ${summaryColumns}, trips.description, trips.version, me.budget_limit_cents,
      (SELECT plan FROM users JOIN trip_members ON user_id = users.id WHERE trip_id = trips.id AND role = 'owner') AS owner_plan
    FROM ${myTrips}
    WHERE me.user_id = ${userId} AND trips.id = ${tripId}
  `
  return trip && withTripColors(trip)
}

export function createTrip(userId: string, { name, description, cover, startsOn, steps }: TripCreateInput) {
  const stays = startsOn ? getStays(startsOn, steps.map(({ nights }) => nights)) : []

  return sql.begin(async (tx) => {
    await requireTripSlot(tx, userId)

    const [trip] = await tx<[{ id: string }]>`
      INSERT INTO trips (name, description, cover)
      VALUES (${name}, ${description}, ${cover})
      RETURNING id
    `
    await tx`
      INSERT INTO trip_members (trip_id, user_id, role)
      VALUES (${trip.id}, ${userId}, 'owner')
    `
    for (const [index, { place }] of steps.entries()) {
      const stay = stays[index]
      await insertStep(tx, trip.id, { place, arrivalAt: stay?.arrival ?? null, departureAt: stay?.departure ?? null, notes: null })
    }
    return trip
  })
}

export async function updateTrip(tripId: string, { name, description, cover, version }: TripUpdateInput) {
  const { count } = await sql`
    UPDATE trips
    SET name = ${name},
        description = ${description},
        cover = ${cover},
        version = version + 1,
        updated_at = now()
    WHERE id = ${tripId} AND version = ${version}
  `
  if (count === 0) throw createConflictError()
}

// Étapes, membres, dépenses, notes et messages partent avec le voyage
export async function deleteTrip(tripId: string) {
  await sql`DELETE FROM trips WHERE id = ${tripId}`
}
