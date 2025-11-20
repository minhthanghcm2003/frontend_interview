import { Droppable } from '@hello-pangea/dnd'
import type { LucideIcon } from 'lucide-react'
import type { Task, TaskStatus } from '../../../../../types/task'
import ListTasks from './ListTasks/ListTasks'

interface StatusProps {
  status: TaskStatus
  label: string
  icon: LucideIcon
  count: number
  tasks: Task[]
  onEdit?: (task: Task) => void
}

export default function Columns({ status, label, icon: Icon, count, tasks, onEdit }: StatusProps) {
  return (
    <div className='flex-1 w-full md:min-w-auto'>
      <div className='mb-3 pb-2 border-b border-gray-200'>
        <h4 className='text-sm font-semibold flex items-center gap-2 text-gray-700'>
          <Icon className='w-4 h-4' />
          <span>{label}</span>
          <span className='ml-1 px-2 py-0.5 bg-gray-100 rounded-full text-xs font-normal text-gray-600'>
            {count}
          </span>
        </h4>
      </div>
      {/* Đường dẫn để em tham khảo về cấu trúc của thư viện và những tham số cần thiết để triển khai thả */}
      {/* https://github.com/hello-pangea/dnd/blob/main/docs/api/droppable.md#children-function */}

      {/* provided sẽ cung cấp 1 vài phương thức như innerRef để thư viện biết đang tương tác với DOM Element (ListCard) 
          droppableProp là một object trả về các trường thông tin cần thiết (Như thông tin Column, id)
          placeholder là element giữ chỗ cho Task tại (ListTasks)
      */}

      {/* snapshot sẽ cung cấp 1 vào thông tin như isDraggingOver là có đang có item được kéo vào drop zone ko */}
      <Droppable droppableId={status}>
        {(provided, snapshot) => {
          return (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`mt-3 min-h-[200px] rounded-lg transition-colors ${
                snapshot.isDraggingOver ? 'bg-blue-50' : ''
              }`}
            >
              <ListTasks tasks={tasks} onEdit={onEdit} />
              {provided.placeholder}
            </div>
          )
        }}
      </Droppable>
    </div>
  )
}
