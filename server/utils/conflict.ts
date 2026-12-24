export function createConflictError() {
  return createError({
    statusCode: 409,
    message: 'Un autre membre a modifié cet élément. Recharge la page.'
  })
}
