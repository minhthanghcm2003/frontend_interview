import type { Task } from '../../../types/task'

interface CounterItem {
  label: string
  styles?: string
  getCount: (tasks: Task[]) => number
}

interface CounterProps {
  tasks: Task[]
}

export default function Counter({ tasks }: CounterProps) {
  // Tạo hàm tìm số lượng task trong 1 biến để có thể lọc ra các task theo column status
  const taskCounters: CounterItem[] = [
    { label: 'Total', getCount: (tasks) => tasks.length },
    {
      label: 'To do',
      styles: 'text-gray-500',
      getCount: (tasks) => tasks.filter((t) => t.status === 'todo').length,
    },
    {
      label: 'In Progress',
      styles: 'text-orange-500',
      getCount: (tasks) => tasks.filter((t) => t.status === 'inprogress').length,
    },
    {
      label: 'Done',
      styles: 'text-green-500',
      getCount: (tasks) => tasks.filter((t) => t.status === 'done').length,
    },
  ]

  return (
    <div className='flex gap-4 mt-6'>
      {taskCounters.map((item, index) => (
        <div key={index} className='flex gap-3'>
          <div className={`font-semibold ${item.styles}`}>{item.getCount(tasks)}</div>
          <div>{item.label}</div>
        </div>
      ))}
    </div>
  )
}
