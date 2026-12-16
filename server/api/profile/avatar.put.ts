export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { image, extension } = await readAvatar(event)

  return { avatarFilename: await replaceAvatar(user.id, image, extension) }
})
