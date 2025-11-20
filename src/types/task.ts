export type TaskStatus = 'todo' | 'inprogress' | 'done'

export interface SubTask {
  id: string
  title: string
  completed: boolean
}

export interface Task {
  id: string
  title: string
  status: TaskStatus
  description?: string
  dueDate?: string
  subTasks?: SubTask[]
}
