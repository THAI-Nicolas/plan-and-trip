import { colorSchema } from '#shared/schemas/profile'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { color } = await readValidBody(event, colorSchema)

  await updateColor(user.id, color)
  return { color }
})
