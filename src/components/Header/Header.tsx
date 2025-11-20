export default function Header() {
  return (
    <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4'>
      {/* Header bên trái */}
      <section className='flex items-center gap-3 sm:gap-4 w-full sm:w-auto'>
        <div className='w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-black text-white text-sm font-semibold'>
          EN
        </div>

        <div className='font-semibold text-base sm:text-xl h-10 bg-[#ecf0f1] flex justify-center items-center px-3 sm:px-4 rounded-xl flex-1 sm:flex-initial'>
          <span className='truncate'>Task Management Dashboard</span>
        </div>
      </section>
      {/* Header bên phải */}
      <section className='text-base sm:text-xl text-gray-600 self-end sm:self-auto'>
        Front-End Interview
      </section>
    </div>
  )
}
