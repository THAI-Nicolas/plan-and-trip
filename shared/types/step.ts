import type { z } from 'zod'
import type { stepOrderSchema, stepSchema, stepUpdateSchema } from '../schemas/step'
import type { TransportMode } from '../utils/transports'
import type { Place } from './place'

export type StepForm = Omit<z.input<typeof stepSchema>, 'place'> & { place?: Place }
export type StepInput = z.output<typeof stepSchema>
export type StepUpdateInput = z.output<typeof stepUpdateSchema>
export type StepOrderInput = z.output<typeof stepOrderSchema>

// Les dates sont des objets côté serveur, puis du texte une fois reçues par la page
export interface Step<DateValue = string> {
  id: string
  position: number
  placeName: string
  country: string | null
  latitude: number
  longitude: number
  timezone: string
  arrivalAt: DateValue | null
  departureAt: DateValue | null
  // Faux si seul le jour est connu
  hasArrivalTime: boolean
  hasDepartureTime: boolean
  notes: string | null
  version: number
}

export interface LinkedTransport {
  type: TransportMode
  from: string
  to: string | null
}

export interface StepLinkedItems {
  transports: LinkedTransport[]
  activities: string[]
}
