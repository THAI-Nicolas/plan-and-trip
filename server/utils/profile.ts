import type { ProfileInput } from '#shared/types/profile'

export async function getProfile(userId: string) {
  const [profile] = await sql<[ProfileInput]>`
    SELECT display_name, bio, favorite_destinations, preferred_transport, travel_style
    FROM users
    WHERE id = ${userId}
  `
  return profile
}

export async function updateProfile(userId: string, input: ProfileInput) {
  const [profile] = await sql<[ProfileInput]>`
    UPDATE users
    SET display_name = ${input.displayName},
        bio = ${input.bio},
        favorite_destinations = ${input.favoriteDestinations},
        preferred_transport = ${input.preferredTransport},
        travel_style = ${input.travelStyle},
        updated_at = now()
    WHERE id = ${userId}
    RETURNING display_name, bio, favorite_destinations, preferred_transport, travel_style
  `
  return profile
}

export async function updateColor(userId: string, color: UserColor) {
  await sql`
    UPDATE users
    SET color = ${color}, updated_at = now()
    WHERE id = ${userId} AND deleted_at IS NULL
  `
}
