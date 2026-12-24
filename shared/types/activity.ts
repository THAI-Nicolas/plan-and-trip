import type { z } from 'zod'
import type { activitySchema } from '../schemas/activity'
import type { ActivityCategory } from '../utils/activities'

export type ActivityForm = Omit<z.input<typeof activitySchema>, 'category'> & { category?: ActivityCategory }
export type ActivityInput = z.output<typeof activitySchema>

// Les dates sont des objets côté serveur, puis du texte une fois reçues par la page
export interface Activity<DateValue = string> {
  id: string
  stepId: string
  name: string
  category: ActivityCategory
  startsAt: DateValue | null
  endsAt: DateValue | null
  address: string | null
  notes: string | null
  version: number
}
