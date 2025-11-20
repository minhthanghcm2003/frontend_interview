interface DeleteModalProps {
  isOpen: boolean
  onClose: () => void
  onDelete: () => void
  taskTitle: string
}

export default function DeleteModal({ isOpen, onClose, onDelete, taskTitle }: DeleteModalProps) {
  if (!isOpen) return null

  return (
    <>
      <div className='fixed inset-0 bg-black/50 backdrop-blur-sm z-40' onClick={onClose} />
      <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
        <div className='bg-white rounded-2xl shadow-xl w-full max-w-sm'>
          <div className='p-6'>
            <h3 className='text-xl font-bold text-red-600 mb-3'>Confirm Deletion</h3>
            <p className='text-gray-700 mb-6'>
              Are you sure you want to delete: **{taskTitle}**? This action cannot be undone.
            </p>

            <div className='flex justify-end gap-3'>
              <button
                type='button'
                onClick={onClose}
                className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors'
              >
                Cancel
              </button>

              <button
                type='button'
                onClick={onDelete}
                className='px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors'
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
