import { z } from 'zod'
import { TRIP_COVERS } from '../utils/covers'
import { localDaySchema } from './date-time'
import { placeSchema } from './place'
import { optionalText } from './text'
import { versionSchema } from './version'

export const TRIP_NAME_MAX_LENGTH = 80
export const TRIP_DESCRIPTION_MAX_LENGTH = 500
export const TRIP_STEPS_MAX = 30
export const STEP_NIGHTS_MAX = 90

const INVALID_NIGHTS = `Choisis entre 0 et ${STEP_NIGHTS_MAX} nuits.`

export const tripSchema = z.object({
  name: z
    .string('Indique le nom du voyage.')
    .trim()
    .min(2, 'Le nom doit contenir au moins 2 caractères.')
    .max(TRIP_NAME_MAX_LENGTH, `Le nom ne peut pas dépasser ${TRIP_NAME_MAX_LENGTH} caractères.`),
  description: optionalText(TRIP_DESCRIPTION_MAX_LENGTH),
  cover: z.enum(TRIP_COVERS, 'Choisis une image de la galerie.')
})

// Sans date de début, les nuits ne sont pas enregistrées : une étape ne connaît que ses dates
export const tripCreateSchema = tripSchema.extend({
  description: tripSchema.shape.description.default(null),
  startsOn: localDaySchema.nullable().default(null),
  steps: z
    .array(z.object({
      place: placeSchema,
      nights: z.int(INVALID_NIGHTS).min(0, INVALID_NIGHTS).max(STEP_NIGHTS_MAX, INVALID_NIGHTS)
    }))
    .max(TRIP_STEPS_MAX, `Un voyage peut commencer avec ${TRIP_STEPS_MAX} étapes au maximum. Ajoute les autres ensuite.`)
    .default([])
})

export const tripUpdateSchema = tripSchema.extend({ version: versionSchema })
