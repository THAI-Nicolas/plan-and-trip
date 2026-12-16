export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  await removeAvatar(user.id)
  return sendNoContent(event)
})
