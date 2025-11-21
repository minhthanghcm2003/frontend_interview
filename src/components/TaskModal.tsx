import { useState } from 'react'
import type { Task, TaskStatus, SubTask } from '../types/task'
import { Trash, Plus, X } from 'lucide-react'
import DeleteModal from './DeleteModal'

interface TaskModalProps {
  isOpen: boolean
  onClose: () => void
  onDelete: (taskId: string) => void
  onSubmit: (task: Task) => void
  mode: 'create' | 'edit'
  task?: Task | null
}

export default function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  onDelete,
  mode,
  task,
}: TaskModalProps) {
  //Tạo 1 state formData chứa các giá trị của form
  //Khi mode = 'edit' và có task thì đổ dữ liệu vào, còn lại để giá trị mặc định
  console.log(task)
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: (task?.status || 'todo') as TaskStatus,
    dueDate: task?.dueDate || '',
    subTasks: task?.subTasks || [],
  })
  //1 State về subTask
  const [newSubTask, setNewSubTask] = useState('')
  //State để xử lý deleteModal
  const [isConfirm, setIsConfirm] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title.trim()) {
      alert('Please enter a task title')
      return
    }
    //Tạo 1 object chứa các thông tin bao gồm (id, title, description, status, dueDate, subTasks) của task
    const submittedTask: Task =
      //Nếu là edit thì rải lại giá trị cũ của task
      mode === 'edit' && task
        ? {
            ...task,
            title: formData.title.trim(),
            description: formData.description.trim(),
            status: formData.status,
            dueDate: formData.dueDate,
            subTasks: formData.subTasks,
          }
        : {
            id: Date.now().toString(),
            title: formData.title.trim(),
            description: formData.description.trim(),
            status: formData.status,
            dueDate: formData.dueDate,
            subTasks: formData.subTasks,
          }
    //Lấy từ props truyền vào cụ thể là handleAddTask(submittedTask)
    //submittedTask gồm các trường ở trên
    onSubmit(submittedTask)
  }

  //Hàm thêm subtask vào danh sách
  //Kiểm tra nếu input rỗng thì return không làm gì
  //Tạo 1 object subtask mới với id là timestamp, title từ input được lưu vào state newSubTask, và completed mặc định là false
  //Cập nhật formData bằng cách spread giá trị cũ và thêm subtask mới vào mảng subTasks
  //Reset input về rỗng sau khi thêm
  const handleAddSubTask = () => {
    if (!newSubTask.trim()) return

    const subTask: SubTask = {
      id: Date.now().toString(),
      title: newSubTask.trim(),
      completed: false,
    }

    setFormData({ ...formData, subTasks: [...formData.subTasks, subTask] })
    setNewSubTask('')
  }

  //Hàm xóa subtask khỏi danh sách
  //Nhận vào subTaskId cần xóa
  //Cập nhật formData bằng cách filter ra những subtask có id khác với id cần xóa
  const handleRemoveSubTask = (subTaskId: string) => {
    setFormData({
      ...formData,
      subTasks: formData.subTasks.filter((sub) => sub.id !== subTaskId),
    })
  }

  //Hàm toggle trạng thái completed của subtask
  //Nhận vào subTaskId cần toggle
  //Cập nhật formData bằng cách map qua mảng subTasks
  //Nếu id trùng với subTaskId thì đảo ngược giá trị completed, còn lại giữ nguyên
  const handleToggleSubTask = (subTaskId: string) => {
    setFormData({
      ...formData,
      subTasks: formData.subTasks.map((st) =>
        st.id === subTaskId ? { ...st, completed: !st.completed } : st
      ),
    })
  }

  const handleClose = () => {
    onClose()
  }
  //Mở DeleteModal
  const handleOpenDelete = () => {
    if (task?.id) {
      setIsConfirm(true)
    }
  }
  //Hàm xóa được xử lý từ MainContent chỉ cần tìm được task.id cần xóa và truyền vào onDelete
  //handleDeleteTask(task.id)
  const handleDelete = () => {
    if (task?.id) {
      onDelete(task.id)
      setIsConfirm(false)
      onClose()
    }
  }
  //Chỉ mở DeleteModal khi có state isConfirm và mode = 'edit' và có task
  if (isConfirm && mode === 'edit' && task) {
    return (
      <DeleteModal
        isOpen={true}
        onClose={() => setIsConfirm(false)}
        onDelete={handleDelete}
        taskTitle={task.title}
      />
    )
  }
  return (
    <>
      {/* Background blur */}
      <div className='fixed inset-0 bg-black/20 backdrop-blur-sm z-40' />
      {/* Tạo 1 lớp giả nữa set position cha cho form */}
      <div className='fixed inset-0 z-50 flex items-center w-auto h-auto justify-center p-4'>
        {/* Khung của form - responsive width */}
        <div className='bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto'>
          {/* header của form */}
          <div className='flex items-center justify-between p-4 border-b border-gray-200'>
            <h3 className='text-lg font-semibold'>
              {mode === 'create' ? 'Create New Task' : 'Edit Task'}
            </h3>
            <button
              onClick={handleClose}
              className='text-gray-400 hover:text-gray-600 text-2xl cursor-pointer'
              type='button'
            >
              &times;
            </button>
          </div>

          {/* Phần content */}
          <form onSubmit={handleSubmit} className='p-4'>
            <div className='mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>Title</label>
              <input
                type='text'
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder='Enter task title...'
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
                autoFocus
              />
            </div>

            <div className='mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
                placeholder='Add description...'
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 resize-none'
              />
            </div>

            {/* Status và Due Date cùng 1 hàng */}
            <div className='mb-4 flex gap-3'>
              <div className='flex-1'>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as TaskStatus })
                  }
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
                >
                  <option value='todo'>To Do</option>
                  <option value='inprogress'>In Progress</option>
                  <option value='done'>Done</option>
                </select>
              </div>

              <div className='flex-1'>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Due Date</label>
                <input
                  type='date'
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
                />
              </div>
            </div>

            <div className='mb-6'>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Sub Tasks</label>

              {/* List subtasks chỉ render khi có subTasks được thêm vào*/}
              {formData.subTasks.length > 0 && (
                <div className='mb-3 space-y-2'>
                  {formData.subTasks.map((subTask) => (
                    <div
                      key={subTask.id}
                      className='flex items-center gap-2 p-2 bg-gray-50 rounded-md'
                    >
                      <input
                        type='checkbox'
                        checked={subTask.completed}
                        onChange={() => handleToggleSubTask(subTask.id)}
                        className='w-4 h-4 rounded border-gray-300 cursor-pointer'
                      />
                      <span
                        className={`flex-1 text-sm ${
                          subTask.completed ? 'line-through text-gray-400' : 'text-gray-700'
                        }`}
                      >
                        {subTask.title}
                      </span>
                      <button
                        type='button'
                        onClick={() => handleRemoveSubTask(subTask.id)}
                        className='text-red-500 hover:text-red-700 cursor-pointer transition-colors'
                      >
                        <X className='w-4 h-4' />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add subtask input */}
              <div className='flex gap-2'>
                <input
                  type='text'
                  value={newSubTask}
                  onChange={(e) => setNewSubTask(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubTask())}
                  placeholder='Add a subtask...'
                  className='flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-sm'
                />
                <button
                  type='button'
                  onClick={handleAddSubTask}
                  className='px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors cursor-pointer'
                >
                  <Plus className='w-4 h-4 text-gray-600' />
                </button>
              </div>
            </div>

            {/* Các nút thao tác */}
            <div className='flex justify-between gap-3'>
              {mode === 'edit' && (
                <button
                  type='button'
                  onClick={handleOpenDelete}
                  className='bg-red-700 text-white px-4 py-2 rounded-md flex justify-center items-center gap-1 cursor-pointer hover:bg-red-800 transition-colors'
                >
                  <Trash className='h-4 w-4' />
                  Delete
                </button>
              )}

              <div className={`flex gap-3 ${mode === 'create' ? 'ml-auto' : ''}`}>
                <button
                  type='button'
                  onClick={handleClose}
                  className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer'
                >
                  Cancel
                </button>

                <button
                  type='submit'
                  className='px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors cursor-pointer'
                >
                  {mode === 'create' ? 'Create Task' : 'Save Changes'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
