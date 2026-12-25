import { TRIP_NAME_MAX_LENGTH } from '#shared/schemas/trip'

// « Milan, Gênes et Bastia », puis « De Milan à Rome » à partir de quatre étapes
export function suggestTripName(places: string[]) {
  const first = places[0] ?? ''
  const last = places.at(-1) ?? ''
  const loop = places.length > 1 && first === last

  let name = first
  if (places.length > 3) name = loop ? first : `De ${first} à ${last}`
  else if (places.length > 1) name = `${places.slice(0, -1).join(', ')} et ${last}`

  return name.length <= TRIP_NAME_MAX_LENGTH ? name : first.slice(0, TRIP_NAME_MAX_LENGTH).trim()
}
