// Grandes photos, chacune en plusieurs largeurs. Nom des fichiers : « manarola-1280.avif ».
const FILES = import.meta.glob<string>('~/assets/img/landing/*.{avif,webp}', { eager: true, query: '?url', import: 'default' })

function getSources(photo: string, format: 'avif' | 'webp') {
  return Object.entries(FILES).flatMap(([path, url]) => {
    const [, name, width, extension] = path.match(/([^/]+)-(\d+)\.(\w+)$/) ?? []
    return name === photo && extension === format ? [{ url, width: Number(width) }] : []
  })
}

// Le navigateur choisit le fichier adapté à la taille affichée
export function getPhotoSrcset(photo: string, format: 'avif' | 'webp') {
  return getSources(photo, format).map(({ url, width }) => `${url} ${width}w`).join(', ')
}

export function getPhotoUrl(photo: string, width: number) {
  return getSources(photo, 'webp').find(source => source.width === width)?.url
}
