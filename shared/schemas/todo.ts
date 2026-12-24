import { z } from 'zod'
import { OUTDATED_PAGE, versionSchema } from './version'

export const TODO_CONTENT_MAX_LENGTH = 200

export const todoSchema = z.object({
  content: z
    .string('Écris la tâche à ajouter.')
    .trim()
    .min(1, 'Écris la tâche à ajouter.')
    .max(TODO_CONTENT_MAX_LENGTH, `La tâche ne peut pas dépasser ${TODO_CONTENT_MAX_LENGTH} caractères.`)
})

export const todoUpdateSchema = todoSchema.extend({ version: versionSchema })

export const todoDoneSchema = z.object({ isDone: z.boolean(OUTDATED_PAGE) })
