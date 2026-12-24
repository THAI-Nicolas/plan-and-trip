import { z } from 'zod'
import { TRIP_COVERS } from '../utils/covers'
import { optionalText } from './text'
import { versionSchema } from './version'

export const TRIP_NAME_MAX_LENGTH = 80
export const TRIP_DESCRIPTION_MAX_LENGTH = 500

export const tripSchema = z.object({
  name: z
    .string('Indique le nom du voyage.')
    .trim()
    .min(2, 'Le nom doit contenir au moins 2 caractères.')
    .max(TRIP_NAME_MAX_LENGTH, `Le nom ne peut pas dépasser ${TRIP_NAME_MAX_LENGTH} caractères.`),
  description: optionalText(TRIP_DESCRIPTION_MAX_LENGTH),
  cover: z.enum(TRIP_COVERS, 'Choisis une image de la galerie.')
})

export const tripUpdateSchema = tripSchema.extend({ version: versionSchema })
