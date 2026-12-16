export function getAvatarUrl(filename: string | null) {
  return filename ? `/api/avatars/${filename}` : undefined
}
