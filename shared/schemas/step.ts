import { z } from 'zod'
import { placeSchema } from './place'
import { optionalText } from './text'
import { OUTDATED_PAGE, versionSchema } from './version'

export const STEP_NOTES_MAX_LENGTH = 1000

const INVALID_DATE = 'Indique une date et une heure valides.'

// Heure sur place, sans fuseau : « 2027-04-12T14:00 ». Le serveur ajoute le fuseau du lieu.
const localDateTime = z.iso
  .datetime({ local: true, precision: -1, error: INVALID_DATE })
  .length('2027-04-12T14:00'.length, INVALID_DATE)
  .refine(date => date >= '2000' && date < '2100', INVALID_DATE)
  .nullable()

export const stepSchema = z
  .object({
    place: placeSchema,
    arrivalAt: localDateTime,
    departureAt: localDateTime,
    notes: optionalText(STEP_NOTES_MAX_LENGTH)
  })
  .refine(({ arrivalAt, departureAt }) => !arrivalAt || !departureAt || departureAt > arrivalAt, {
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
