import type { z } from 'zod'
import type { UserIdentity } from './auth'
import type { Place } from './place'
import type { tripCreateSchema, tripSchema, tripUpdateSchema } from '../schemas/trip'
import type { TripCover } from '../utils/covers'
import type { TripRole } from '../utils/permissions'
import type { Plan } from '../utils/plans'

export type TripForm = z.input<typeof tripSchema>
export type TripInput = z.output<typeof tripSchema>
export type TripCreateInput = z.output<typeof tripCreateSchema>
export type TripUpdateInput = z.output<typeof tripUpdateSchema>

export interface TripDraft extends Pick<TripForm, 'name' | 'cover'> {
  startsOn: string | null
  steps: { place: Place, nights: number }[]
}

// La couleur est celle du membre dans ce voyage, parfois différente de celle de son profil
export interface TripMember extends UserIdentity {
  id: string
  role: TripRole
}

// Les dates sont des objets côté serveur, puis du texte une fois reçues par la page
export interface TripSummary<DateValue = string> {
  id: string
  name: string
  cover: TripCover
  role: TripRole
  members: TripMember[]
  startsAt: DateValue | null
  startTimezone: string | null
  endsAt: DateValue | null
  endTimezone: string | null
}

export interface TripDetails<DateValue = string> extends TripSummary<DateValue> {
  description: string | null
  // Le plan du propriétaire fixe les limites du voyage pour tous ses membres
  ownerPlan: Plan
  // Le plafond de la personne connectée. Celui des autres membres n'est jamais envoyé
  budgetLimitCents: number | null
  version: number
}
