import type { FormErrorEvent } from '@nuxt/ui'

// Le champ en erreur peut être hors de l'écran ou caché par la barre du haut, surtout sur mobile
export function focusFirstError({ errors }: FormErrorEvent) {
  const id = errors.find(error => error.id)?.id
  const field = id ? document.getElementById(id) : null

  field?.focus({ preventScroll: true })
  field?.scrollIntoView({ block: 'center' })
}
