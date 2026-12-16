import { z } from 'zod'

// Un champ laissé vide est enregistré comme absent
export function optionalText(maxLength: number) {
  return z
    .string('Ce champ doit contenir du texte.')
    .trim()
    .max(maxLength, `${maxLength} caractères maximum.`)
    .transform(value => value || null)
    .nullable()
}
