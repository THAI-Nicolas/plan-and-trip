// Les membres d'un voyage voient les photos des autres : le nom aléatoire du fichier sert de clé
export default defineEventHandler(async (event) => {
  await requireUser(event)
  const image = await readImage(getRouterParam(event, 'filename') ?? '')

  if (!image) {
    throw createError({ statusCode: 404, message: 'Cette photo n\'existe plus.' })
  }

  setResponseHeaders(event, {
    'Content-Type': image.mimeType,
    'X-Content-Type-Options': 'nosniff',
    // Une nouvelle photo a un nouveau nom : le navigateur peut garder celle-ci
    'Cache-Control': 'private, max-age=31536000, immutable'
  })
  return image.content
})
