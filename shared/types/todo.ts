import type { z } from 'zod'
import type { todoSchema } from '../schemas/todo'

export type TodoInput = z.output<typeof todoSchema>

export interface Todo {
  id: string
  content: string
  isDone: boolean
  version: number
}
