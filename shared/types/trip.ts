import type { z } from 'zod'
import type { tripSchema, tripUpdateSchema } from '../schemas/trip'
import type { TripCover } from '../utils/covers'
import type { TripRole } from '../utils/permissions'

// Saisie du formulaire, puis valeurs nettoyées par le schéma
export type TripForm = z.input<typeof tripSchema>
export type TripInput = z.output<typeof tripSchema>
export type TripUpdateInput = z.output<typeof tripUpdateSchema>

// Les dates sont des objets côté serveur, puis du texte une fois reçues par la page
export interface TripSummary<DateValue = string> {
  id: string
  name: string
  cover: TripCover
  role: TripRole
  memberCount: number
  startsAt: DateValue | null
  startTimezone: string | null
  endsAt: DateValue | null
  endTimezone: string | null
}

export interface TripDetails<DateValue = string> extends TripSummary<DateValue> {
  description: string | null
  version: number
}
