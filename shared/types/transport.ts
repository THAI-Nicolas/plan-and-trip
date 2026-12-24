import type { z } from 'zod'
import type { transportSchema, transportUpdateSchema } from '../schemas/transport'
import type { TransportMode } from '../utils/transports'

export type TransportForm = Omit<z.input<typeof transportSchema>, 'type'> & { type?: TransportMode }
export type TransportInput = z.output<typeof transportSchema>
export type TransportUpdateInput = z.output<typeof transportUpdateSchema>

// Les dates sont des objets côté serveur, puis du texte une fois reçues par la page
export interface Transport<DateValue = string> {
  id: string
  type: TransportMode
  fromStepId: string
  toStepId: string | null
  departureAt: DateValue | null
  arrivalAt: DateValue | null
  reference: string | null
  notes: string | null
  version: number
}
