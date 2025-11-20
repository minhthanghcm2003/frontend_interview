import type { Task } from '../../../../../../types/task'
import TaskCard from './TaskCard/TaskCard'

interface TaskListProps {
  tasks: Task[]
  onEdit?: (task: Task) => void
}

export default function ListTasks({ tasks, onEdit }: TaskListProps) {
  if (tasks.length === 0) {
    return <div className='text-center py-8 text-gray-400 text-sm'>No tasks yet</div>
  }

  return (
    <div className='space-y-0'>
      {tasks.map((task, index) => (
        <TaskCard key={task.id} task={task} index={index} onEdit={onEdit} />
      ))}
    </div>
  )
}
