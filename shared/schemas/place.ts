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

const CHOOSE_PLACE = 'Choisis un lieu dans la liste.'

export const placeSchema = z.object({
  name: z.string(CHOOSE_PLACE).trim().min(1, CHOOSE_PLACE).max(200, CHOOSE_PLACE),
  country: z.string(CHOOSE_PLACE).trim().max(100, CHOOSE_PLACE).nullable(),
  latitude: z.number(CHOOSE_PLACE).min(-90, CHOOSE_PLACE).max(90, CHOOSE_PLACE),
  longitude: z.number(CHOOSE_PLACE).min(-180, CHOOSE_PLACE).max(180, CHOOSE_PLACE)
}, CHOOSE_PLACE)
