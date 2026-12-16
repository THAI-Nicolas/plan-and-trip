import type { H3Event } from 'h3'

// La photo est le corps de la demande, sans formulaire autour
export async function readAvatar(event: H3Event) {
  // Node refuse un corps plus long que la taille annoncée : la vérifier suffit à ne jamais trop lire
  const size = Number(getRequestHeader(event, 'content-length'))

  if (size > AVATAR_MAX_BYTES) {
    throw createError({ statusCode: 413, message: AVATAR_SIZE_MESSAGE })
  }

  const image = size > 0 ? await readRawBody(event, false) : undefined
  const extension = image && getImageExtension(image)

  if (!image || !extension) {
    throw createError({ statusCode: 415, message: AVATAR_TYPE_MESSAGE })
  }
  return { image, extension }
}

// La ligne est verrouillée : deux envois simultanés ne laissent pas de fichier oublié
async function updateAvatarFilename(userId: string, filename: string | null) {
  const [user] = await sql<{ previousFilename: string | null }[]>`
    UPDATE users
    SET avatar_filename = ${filename}, updated_at = now()
    FROM (
      SELECT id, avatar_filename AS previous_filename
      FROM users
      WHERE id = ${userId} AND deleted_at IS NULL
      FOR UPDATE
    ) AS previous
    WHERE users.id = previous.id
    RETURNING previous_filename
  `
  return user?.previousFilename
}

export async function replaceAvatar(userId: string, image: Buffer, extension: string) {
  const filename = await saveImage(image, extension)

  const previousFilename = await updateAvatarFilename(userId, filename).catch(async (error) => {
    await deleteImage(filename)
    throw error
  })
  if (previousFilename) await deleteImage(previousFilename)
  return filename
}

export async function removeAvatar(userId: string) {
  const previousFilename = await updateAvatarFilename(userId, null)
  if (previousFilename) await deleteImage(previousFilename)
}
