// Redessiner l'image retire aussi ses données cachées, dont la position GPS
export async function cropToSquare(file: File, maxSize: number) {
  const image = await createImageBitmap(file)
  const side = Math.min(image.width, image.height)
  const size = Math.min(side, maxSize)

  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size

  const context = canvas.getContext('2d')!
  context.imageSmoothingQuality = 'high'
  // Le JPEG n'a pas de transparence : sans fond blanc, elle deviendrait noire
  context.fillStyle = 'white'
  context.fillRect(0, 0, size, size)
  context.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size)
  image.close()

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Image vide')), 'image/jpeg', 0.85)
  })
}
