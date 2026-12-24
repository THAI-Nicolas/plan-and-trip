import { z } from 'zod'
import { TRANSPORT_MODES } from '../utils/transports'
import { localDateTimeSchema } from './date-time'
import { stepIdSchema } from './step'
import { optionalText } from './text'
import { versionSchema } from './version'

export const TRANSPORT_REFERENCE_MAX_LENGTH = 100
export const TRANSPORT_NOTES_MAX_LENGTH = 1000

export const transportSchema = z
  .object({
    type: z.enum(TRANSPORT_MODES, 'Choisis un type de transport.'),
    fromStepId: stepIdSchema,
    // Sans étape d'arrivée, le transport est utilisé sur place
    toStepId: stepIdSchema.nullable(),
    departureAt: localDateTimeSchema.nullable(),
    arrivalAt: localDateTimeSchema.nullable(),
    reference: optionalText(TRANSPORT_REFERENCE_MAX_LENGTH),
    notes: optionalText(TRANSPORT_NOTES_MAX_LENGTH)
  })
  .refine(({ fromStepId, toStepId }) => fromStepId !== toStepId, {
    path: ['toStepId'],
    error: 'Choisis une autre étape que celle du départ.'
  })

export const transportUpdateSchema = transportSchema.safeExtend({ version: versionSchema })
