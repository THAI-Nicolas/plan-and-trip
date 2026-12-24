// Dans le navigateur seulement : le serveur ne connaît pas toujours l'adresse publique du site
export function getInvitationUrl(code: string) {
  return `${location.origin}/invitation/${code}`
}
