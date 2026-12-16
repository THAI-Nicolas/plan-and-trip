import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { extname, resolve } from 'node:path'

const { uploadDir } = useRuntimeConfig()

if (!uploadDir) {
  throw new Error('NUXT_UPLOAD_DIR n\'existe pas. Complète le .env .')
}

const MIME_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp'
}

// Un nom créé par saveImage, et rien d'autre : impossible de viser un autre fichier du serveur
const FILENAME_PATTERN = /^[0-9a-f-]{36}\.(?:jpg|png|webp)$/

function getPath(filename: string) {
  return resolve(uploadDir, filename)
}

// Le format se lit dans les premiers octets : l'extension et le type annoncés peuvent mentir
export function getImageExtension(image: Buffer) {
  if (image.subarray(0, 3).equals(Buffer.from([0xFF, 0xD8, 0xFF]))) return '.jpg'
  if (image.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]))) return '.png'
  if (image.toString('latin1', 0, 4) === 'RIFF' && image.toString('latin1', 8, 12) === 'WEBP') return '.webp'
  return null
}

export async function saveImage(image: Buffer, extension: string) {
  const filename = `${randomUUID()}${extension}`
  await mkdir(uploadDir, { recursive: true })
  await writeFile(getPath(filename), image, { flag: 'wx' })
  return filename
}

export async function readImage(filename: string) {
  if (!FILENAME_PATTERN.test(filename)) return null

  const content = await readFile(getPath(filename)).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  return content && { content, mimeType: MIME_TYPES[extname(filename)]! }
}

// Un fichier qui résiste ne doit pas faire échouer la demande : la base ne le référence déjà plus
export async function deleteImage(filename: string) {
  await rm(getPath(filename), { force: true }).catch(error => console.error(`Image non supprimée : ${filename}`, error))
}
