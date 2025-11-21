import type { Task } from '../../types/task'

interface DashboardPanelProps {
  tasks: Task[]
}

export default function DashboardPanel({ tasks }: DashboardPanelProps) {
  const todoCount = tasks.filter((t) => t.status === 'todo').length
  const inProgressCount = tasks.filter((t) => t.status === 'inprogress').length
  const doneCount = tasks.filter((t) => t.status === 'done').length
  const completionRate = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0

  return (
    <div className='space-y-4 sticky top-4'>
      {/* Task Overview Card */}
      <div className='bg-white rounded-lg border border-gray-200 p-4 shadow-sm'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>Task Overview</h3>
        <div className='grid grid-cols-2 gap-3 mb-4'>
          <div className='p-3 bg-blue-50 rounded-lg border border-blue-100'>
            <p className='text-2xl font-bold text-blue-600'>{tasks.length}</p>
            <p className='text-xs text-blue-700 mt-1'>Total</p>
          </div>
          <div className='p-3 bg-green-50 rounded-lg border border-green-100'>
            <p className='text-2xl font-bold text-green-600'>{doneCount}</p>
            <p className='text-xs text-green-700 mt-1'>Done</p>
          </div>
        </div>

        {/* Progress bars */}
        <div className='space-y-3'>
          <div>
            <div className='flex justify-between text-xs text-gray-600 mb-1'>
              <span>To Do</span>
              <span>{todoCount}</span>
            </div>
            <div className='w-full bg-gray-200 rounded-full h-2'>
              <div
                className='bg-gray-500 h-2 rounded-full transition-all'
                style={{
                  width: `${tasks.length > 0 ? (todoCount / tasks.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
          <div>
            <div className='flex justify-between text-xs text-gray-600 mb-1'>
              <span>In Progress</span>
              <span>{inProgressCount}</span>
            </div>
            <div className='w-full bg-gray-200 rounded-full h-2'>
              <div
                className='bg-orange-500 h-2 rounded-full transition-all'
                style={{
                  width: `${tasks.length > 0 ? (inProgressCount / tasks.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
          <div>
            <div className='flex justify-between text-xs text-gray-600 mb-1'>
              <span>Done</span>
              <span>{doneCount}</span>
            </div>
            <div className='w-full bg-gray-200 rounded-full h-2'>
              <div
                className='bg-green-500 h-2 rounded-full transition-all'
                style={{
                  width: `${tasks.length > 0 ? (doneCount / tasks.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Completion Rate Card */}
      <div className='bg-linear-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200 p-4 shadow-sm'>
        <h3 className='text-lg font-semibold text-gray-900 mb-2'>Completion Rate</h3>
        <div className='flex items-center justify-center'>
          <div className='relative w-32 h-32'>
            <svg className='w-full h-full transform -rotate-90'>
              <circle cx='64' cy='64' r='56' stroke='#d1fae5' strokeWidth='12' fill='none' />
              <circle
                cx='64'
                cy='64'
                r='56'
                stroke='#10b981'
                strokeWidth='12'
                fill='none'
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - completionRate / 100)}`}
                strokeLinecap='round'
                className='transition-all duration-700 ease-out'
              />
            </svg>
            <div className='absolute inset-0 flex items-center justify-center'>
              <span className='text-3xl font-bold text-green-600'>{completionRate}%</span>
            </div>
          </div>
        </div>
        <p className='text-center text-sm text-gray-600 mt-2'>
          {doneCount} of {tasks.length} tasks completed
        </p>
      </div>
    </div>
  )
}
