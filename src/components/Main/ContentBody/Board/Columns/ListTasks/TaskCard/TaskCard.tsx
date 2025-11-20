import { Draggable } from '@hello-pangea/dnd'
import { CalendarRange, ClipboardList, GripVertical } from 'lucide-react'
import type { Task } from '../../../../../../../types/task'

//Interface định nghĩa props của TaskCard component
//task: Object chứa thông tin task cần hiển thị (title, description, status, subTasks, dueDate)
//index: Vị trí của task trong list (dùng cho thư viện dnd để track thứ tự)
//onEdit: Callback function khi click vào card để mở modal edit
interface TaskCardProps {
  task: Task
  index: number
  onEdit?: (task: Task) => void
}

export default function TaskCard({ task, index, onEdit }: TaskCardProps) {
  const taskStatus ={
    getTaskColor: (task: Task): string => {
      switch(task.status){
        case "todo":
          return 'border-l-gray-500'
        case "inprogress":
          return 'border-l-orange-500'
        case "done":
          return 'border-l-green-500'
          default:
            return 'border-l-gray-500'
      }
    }
  }
  //Hàm xử lý khi click vào card
  //Dùng để mở TaskModal ở mode edit
  const handleCardClick = () => {
    if (onEdit) {
      onEdit(task)
    }
  }
  //Tính số lượng subtasks đã hoàn thành
  //Filter qua mảng subTasks, lấy những subtask có completed = true, đếm length
  const completedSubTasks = task.subTasks?.filter((sub) => sub.completed).length || 0
  
  //Tính tổng số subtasks
  //Lấy length của mảng subTasks, nếu không có thì trả về 0
  const totalSubTasks = task.subTasks?.length || 0


  // lấy chuỗi màu của task
  const statusColor = taskStatus.getTaskColor(task);
  return (
    //Draggable: Component của thư viện dnd để task có thể kéo thả được
    //draggableId: ID duy nhất của task (dùng để track khi kéo thả)
    //index: Vị trí của task trong list (dùng để sắp xếp lại thứ tự)
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          //innerRef: Ref để thư viện dnd theo dõi DOM element (TaskCard)
          ref={provided.innerRef}
          //draggableProps: Props cần thiết để element có thể kéo được (data attributes, style)
          {...provided.draggableProps}
          onClick={handleCardClick}
          //snapshot.isDragging: true khi đang kéo task này, dùng để thêm style đặc biệt
          className={`bg-white border-l-4 ${statusColor} border border-gray-200 rounded-md p-3 mb-3 hover:shadow-md transition-all cursor-pointer group ${
            snapshot.isDragging ? 'shadow-xl opacity-90' : ''
          }`}
        >
          <div className='flex items-start gap-3'>
            <div className='flex-1 min-w-0'>
              <h5 className='text-sm font-medium text-gray-900 mb-2'>{task.title}</h5>
              
              {task.description && (
                <p className='text-xs text-gray-500 line-clamp-2 mb-2'>{task.description}</p>
              )}

              {/* Danh sách subtasks (chỉ hiển thị nếu có) */}
              {task.subTasks && task.subTasks.length > 0 && (
                <div className='mb-2 space-y-1'>
                  {task.subTasks.map((subTask) => (
                    <div key={subTask.id} className='flex items-center gap-2'>
                      {/* Checkbox hiển thị trạng thái completed */}
                      {/* readOnly: Không cho phép click (chỉ xem) */}
                      {/* pointer-events-none: Tắt tất cả events */}
                      {/* stopPropagation: Ngăn event bubble lên card (tránh mở modal khi click checkbox) */}
                      <input
                        type='checkbox'
                        checked={subTask.completed}
                        readOnly
                        className='w-3 h-3 rounded border-gray-300 pointer-events-none'
                        onClick={(e) => e.stopPropagation()}
                      />

                      {/* line-through: Gạch ngang nếu completed */}
                      <span
                        className={`text-xs ${
                          subTask.completed
                            ? 'line-through text-gray-400'
                            : 'text-gray-600'
                        }`}
                      >
                        {subTask.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Footer: Hiển thị thông tin tổng quan */}
              <div className='flex items-center gap-3 text-xs text-gray-400'>
                {/* Hiển thị số subtasks hoàn thành/tổng số (chỉ hiển thị nếu có subtasks) */}
                {totalSubTasks > 0 && (
                  <span className='flex justify-center items-center gap-2'>
                    <ClipboardList />
                    {completedSubTasks}/{totalSubTasks} tasks
                  </span>
                )}
                {task.dueDate && (
                  <span className='flex justify-center items-center gap-2'>
                    <CalendarRange />
                    {new Date(task.dueDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                )}
              </div>
            </div>
            {/* Drag handle: Icon để kéo task */}
            {/* dragHandleProps: Props để element này trở thành handle (chỉ kéo được khi bấm vào đây) */}
            {/* opacity-0 group-hover:opacity-100: Chỉ hiện khi hover vào card */}
            <button
              {...provided.dragHandleProps}
              className='opacity-0 group-hover:opacity-100 transition-opacity'
              onClick={(e) => e.stopPropagation()}
            >
              <GripVertical className='w-4 h-4 text-gray-400' />
            </button>
          </div>
        </div>
      )}
    </Draggable>
  )
}
