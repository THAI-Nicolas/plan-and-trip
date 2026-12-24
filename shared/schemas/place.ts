import { z } from 'zod'

export const PLACE_SEARCH_MIN_LENGTH = 2
export const PLACE_SEARCH_MAX_LENGTH = 100

export const placeSearchSchema = z.object({
  q: z
    .string('Indique un lieu.')
    .trim()
    .toLowerCase()
    .overwrite(text => text.replace(/\s+/g, ' '))
    .min(PLACE_SEARCH_MIN_LENGTH, `Tape au moins ${PLACE_SEARCH_MIN_LENGTH} caractères.`)
    .max(PLACE_SEARCH_MAX_LENGTH, `Le nom du lieu ne peut pas dépasser ${PLACE_SEARCH_MAX_LENGTH} caractères.`)
})
