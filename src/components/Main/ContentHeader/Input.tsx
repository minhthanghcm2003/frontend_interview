import { Search } from 'lucide-react'

interface InputProps {
  value: string
  onChange: (value: string) => void
}

export default function Input({ value, onChange }: InputProps) {
  return (
    <div className='relative w-full'>
      <label
        htmlFor='search'
        className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer'
      >
        <Search size={20} />
      </label>
      <input
        id='search'
        type='text'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='h-12 w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        placeholder='Search...'
      />
    </div>
  )
}
