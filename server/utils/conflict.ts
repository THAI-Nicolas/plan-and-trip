// La version envoyée n'est plus celle de la base : l'élément a changé depuis que l'utilisateur l'a lu
export function createConflictError() {
  return createError({
    statusCode: 409,
    message: 'Un autre membre a modifié cet élément. Recharge la page.'
  })
}
