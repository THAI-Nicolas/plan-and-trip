import type { z } from 'zod'
import type { tripSchema, tripUpdateSchema } from '../schemas/trip'

// Saisie du formulaire, puis valeurs nettoyées par le schéma
export type TripForm = z.input<typeof tripSchema>
export type TripInput = z.output<typeof tripSchema>
export type TripUpdateInput = z.output<typeof tripUpdateSchema>
