import type { z } from 'zod'
import type { todoSchema, todoUpdateSchema } from '../schemas/todo'

export type TodoInput = z.output<typeof todoSchema>
export type TodoUpdateInput = z.output<typeof todoUpdateSchema>

export interface Todo {
  id: string
  content: string
  visibility: TodoInput['visibility']
  authorId: string
  authorName: string
  isDone: boolean
  doneById: string | null
  doneByName: string | null
  version: number
}
