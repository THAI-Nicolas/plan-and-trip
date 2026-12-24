import { placeSearchSchema } from '#shared/schemas/place'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { q } = readValidQuery(event, placeSearchSchema)

  return searchPlaces(event, user.id, q)
})
