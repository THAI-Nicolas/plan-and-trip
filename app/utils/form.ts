import type { FormError, FormErrorEvent } from '@nuxt/ui'

interface FormWithErrors {
  setErrors: (errors: FormError[]) => void
  getErrors: () => FormErrorEvent['errors']
}

// Le compteur n'apparaît qu'à l'approche de la limite
export function getLengthHint(text: string | null, maxLength: number) {
  const length = text?.length ?? 0
  return length > maxLength * 0.9 ? `${length}/${maxLength}` : undefined
}

// Le champ en erreur peut être hors de l'écran ou caché par la barre du haut, surtout sur mobile
export function focusFirstError({ errors }: Pick<FormErrorEvent, 'errors'>) {
  const id = errors.find(error => error.id)?.id
  const field = id ? document.getElementById(id) : null

  field?.focus({ preventScroll: true })
  field?.scrollIntoView({ block: 'center' })
}

// Affiche sous chaque champ l'erreur renvoyée par le serveur. Renvoie false si elle ne concerne aucun champ.
export function showApiFieldErrors(form: FormWithErrors | null, error: unknown) {
  const errors = getApiFieldErrors(error)
  if (!form || !errors.length) return false

  form.setErrors(errors)
  // Les champs sont désactivés pendant l'envoi : on attend qu'ils soient de nouveau utilisables
  requestAnimationFrame(() => focusFirstError({ errors: form.getErrors() }))
  return true
}
