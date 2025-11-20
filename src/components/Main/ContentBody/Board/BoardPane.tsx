import { Check, CircleDashed, ListTodo } from 'lucide-react'
import { DragDropContext, type DropResult } from '@hello-pangea/dnd'
import Columns from './Columns/Columns'
import { useMemo } from 'react'
import type { Task, TaskStatus } from '../../../../types/task'

interface BoardPaneProps {
  tasks: Task[]
  onEdit?: (task: Task) => void
  onDragEnd: (taskId: string, newStatus: TaskStatus) => void
}

const statusConfig = {
  todo: { label: 'To do', icon: ListTodo },
  inprogress: { label: 'In Progress', icon: CircleDashed },
  done: { label: 'Done', icon: Check },
}

export default function BoardPane({ tasks, onEdit, onDragEnd }: BoardPaneProps) {
  //Phân loại tasks theo status thành 3 nhóm: todo, inprogress, done
  //Mỗi nhóm là 1 mảng chứa các tasks có status tương ứng
  const tasksByStatus = useMemo(() => {
    return {
      todo: tasks.filter((task) => task.status === 'todo'),
      inprogress: tasks.filter((task) => task.status === 'inprogress'),
      done: tasks.filter((task) => task.status === 'done'),
    }
  }, [tasks])


  //Hàm để tìm được điểm đến của Task
  //Các biến được tách ra từ result trong thư viện dnd
  //Sau khi lấy ra được id và newStatus từ result thì dùng hàm onDragEnd truyền 2 tham số này vào để xử lý kéo thả
  const handleDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result
    if (!destination) return

    const newStatus = destination.droppableId as TaskStatus
    onDragEnd(draggableId, newStatus)
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      {/* Responsive: Stack trên mobile, 3 cột trên tablet+ */}
      <div className='flex flex-col md:flex-row gap-4'>
        {Object.entries(statusConfig).map(([key, config]) => {
          const statusTasks = tasksByStatus[key as keyof typeof tasksByStatus]
          return (
            <Columns
              key={key}
              status={key as TaskStatus}
              {...config}
              count={statusTasks.length}
              tasks={statusTasks}
              onEdit={onEdit}
            />
          )
        })}
      </div>
    </DragDropContext>
  )
}
