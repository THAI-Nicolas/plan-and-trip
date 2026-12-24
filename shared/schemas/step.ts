import { z } from 'zod'
import { toStepEnd, toStepStart } from '../utils/dates'
import { localDayOrDateTimeSchema } from './date-time'
import { placeSchema } from './place'
import { optionalText } from './text'
import { OUTDATED_PAGE, versionSchema } from './version'

export const STEP_NOTES_MAX_LENGTH = 1000

export const stepIdSchema = z.uuid('Choisis une étape.')

export const stepSchema = z
  .object({
    place: placeSchema,
    arrivalAt: localDayOrDateTimeSchema.nullable(),
    departureAt: localDayOrDateTimeSchema.nullable(),
    notes: optionalText(STEP_NOTES_MAX_LENGTH)
  })
  .refine(({ arrivalAt, departureAt }) => !arrivalAt || !departureAt || toStepEnd(departureAt) > toStepStart(arrivalAt), {
    path: ['departureAt'],
    error: 'Le départ doit être après l\'arrivée.'
  })

export const stepUpdateSchema = stepSchema.safeExtend({ version: versionSchema })

// L'ordre lu par l'utilisateur joue le rôle d'une version : il change si un autre membre a touché aux étapes
export const stepOrderSchema = z
  .object({
    previousIds: z.array(z.uuid(OUTDATED_PAGE), OUTDATED_PAGE),
    stepIds: z.array(z.uuid(OUTDATED_PAGE), OUTDATED_PAGE)
  })
  .refine(({ previousIds, stepIds }) => previousIds.toSorted().join() === stepIds.toSorted().join(), {
    path: ['stepIds'],
    error: OUTDATED_PAGE
  })
