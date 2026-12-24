import { z } from 'zod'
import { ACTIVITY_CATEGORIES } from '../utils/activities'
import { localDateTimeSchema } from './date-time'
import { stepIdSchema } from './step'
import { optionalText } from './text'
import { versionSchema } from './version'

export const ACTIVITY_NAME_MAX_LENGTH = 100
export const ACTIVITY_ADDRESS_MAX_LENGTH = 200
export const ACTIVITY_NOTES_MAX_LENGTH = 1000

export const activitySchema = z
  .object({
    name: z
      .string('Indique le nom de l\'activité.')
      .trim()
      .min(1, 'Indique le nom de l\'activité.')
      .max(ACTIVITY_NAME_MAX_LENGTH, `Le nom ne peut pas dépasser ${ACTIVITY_NAME_MAX_LENGTH} caractères.`),
    category: z.enum(ACTIVITY_CATEGORIES, 'Choisis une catégorie.'),
    stepId: stepIdSchema,
    startsAt: localDateTimeSchema.nullable(),
    endsAt: localDateTimeSchema.nullable(),
    address: optionalText(ACTIVITY_ADDRESS_MAX_LENGTH),
    notes: optionalText(ACTIVITY_NOTES_MAX_LENGTH)
  })
  .refine(({ startsAt, endsAt }) => !startsAt || !endsAt || endsAt > startsAt, {
    path: ['endsAt'],
    error: 'La fin doit être après le début.'
  })

export const activityUpdateSchema = activitySchema.safeExtend({ version: versionSchema })
