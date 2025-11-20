import { Plus } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import type { Task, TaskStatus } from '../../types/task'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import BoardPane from './ContentBody/Board/BoardPane'
import Counter from './ContentCounter/Counter'
import Filter from './ContentHeader/Filter'
import Input from './ContentHeader/Input'
import TaskModal from '../TaskModal'
import RevenueChart from '../Dashboard/RevenueChart'
import EmployeeChart from '../Dashboard/EmployeeChart'
import DashboardPanel from '../Dashboard/DashboardPanel'

export default function MainContent() {
  const [tasks, setTasks] = useLocalStorage<Task[]>([], 'tasks')
  const [isModalOpen, setIsModalOpen] = useState(false)
  //clone các task dùng để cập nhật
  const [editTask, setEditTask] = useState<Task | null>(null)
  const [mode, setMode] = useState<'create' | 'edit'>('create')
  //state này dùng để re-trigger form create và edit
  const [modalKey, setModalKey] = useState(0)
  //state tìm kiếm và lọc
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all')
  //Mở TaskModal với mode = create
  const handleOpenCreateModal = () => {
    setEditTask(null)
    setMode('create')
    setModalKey((prev) => prev + 1) //dùng để trigger Modal re-mount
    setIsModalOpen(true)
  }

  //Mở TaskModal với mode = edit và có giá trị của task đó
  const handleOpenEditTask = (task: Task) => {
    setEditTask(task)
    setMode('edit')
    setIsModalOpen(true)
  }

  //Đóng Modal
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditTask(null)
    setMode('create')
  }

  //Thêm Task
  const handleAddTask = (task: Task) => {
    setTasks((prevTasks) => [task, ...prevTasks])
  }

  //Cập nhật Task
  const handleUpdateTask = (task: Task) => {
    setTasks((prevTasks) => prevTasks.map((t) => (t.id === task.id ? task : t)))
  }

  //Hàm submit
  const handleModalSubmit = (task: Task) => {
    if (mode === 'edit') {
      handleUpdateTask(task)
    } else {
      handleAddTask(task)
    }
    handleCloseModal()
  }

  //Hàm xóa task
  const handleDeleteTask = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== taskId))
    handleCloseModal()
  }

  // Đây là 1 biến dùng để lọc từ task với các options
  // Và làm thêm 1 việc là lấy title và description của task -> lowerCase rồi tìm trong state "query"
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus = statusFilter === 'all' || task.status === statusFilter
      const matchesSearch =
        task.title.toLowerCase().includes(query.toLowerCase()) ||
        (task.description?.toLowerCase().includes(query.toLowerCase()) ?? false)

      return matchesStatus && matchesSearch
    })
  }, [tasks, query, statusFilter])

  const handleDragEnd = useCallback(
    (taskId: string, newStatus: TaskStatus) => {
      setTasks((prevTasks) =>
        //callback trả về tất cả các task sau đó map qua từng cái với điều kiện là
        prevTasks.map((task) => {
          //nếu task === taskId cần kéo thì cập nhật newStatus của task
          if (task.id === taskId) {
            // Nếu kéo sang Done, đánh dấu tất cả subtasks là hoàn thành
            if (newStatus === 'done' && task.subTasks && task.subTasks.length > 0) {
              return {
                ...task,
                status: newStatus,
                subTasks: task.subTasks.map((sub) => ({ ...sub, completed: true })),
              }
            }
            // Rải lại các thông tin của task và cập nhật lại status khi được kéo qua cột khác
            return { ...task, status: newStatus }
          }
          return task
        })
      )
    },
    [setTasks]
  )

  return (
    <div className='space-y-4'>
      <section className='flex flex-col md:flex-row gap-3 md:gap-4'>
        <Input value={query} onChange={setQuery} />
        <Filter value={statusFilter} onChange={setStatusFilter} />
        <button
          onClick={handleOpenCreateModal}
          className='flex justify-center truncate w-auto items-center px-6 gap-2 text-white font-semibold rounded-lg text-sm cursor-pointer bg-[#27ae60] hover:bg-[#229954] transition-colors h-12'
        >
          <div>
            <Plus className='w-5 h-5' />
          </div>
          <span>New task</span>
        </button>
      </section>

      {/* Truyền dữ liệu đã được xử lý sau khi lọc và query để counter dựa trên mảng này để đếm */}
      <section>
        <Counter tasks={filteredTasks} />
      </section>

      {/* Layout chia 6 với task và 4 với dashboard */}
      <section className='flex flex-col xl:flex-row gap-6'>
        {/* BoardPane - Full width on mobile/tablet, 60% on xl screens */}
        <div className='w-full xl:flex-6'>
          <BoardPane tasks={filteredTasks} onEdit={handleOpenEditTask} onDragEnd={handleDragEnd} />
        </div>

        {/* Dashboard Analytics Panel - Chỉ hiện trên desktop */}
        <div className='hidden xl:block xl:flex-4'>
          <DashboardPanel tasks={tasks} />
        </div>
      </section>

      {/* Company Analytics Charts - Hiển thị dưới BoardPane */}
      <section className='space-y-4 sm:space-y-6'>
        <h2 className='text-xl sm:text-2xl font-bold text-gray-900'>Company Analytics</h2>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>
          <RevenueChart />
          <EmployeeChart />
        </div>
      </section>

      {/* Task Modal */}
      <TaskModal
        key={mode === 'edit' ? editTask?.id : `create-${modalKey}`}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onDelete={handleDeleteTask}
        onSubmit={handleModalSubmit}
        task={editTask}
        mode={mode}
      />
    </div>
  )
}
