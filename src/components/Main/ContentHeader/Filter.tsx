import { memo } from 'react'
import Select, { type StylesConfig } from 'react-select'
import type { TaskStatus } from '../../../types/task'

interface Option {
  value: TaskStatus | 'all'
  label: string
}

const options: Option[] = [
  { value: 'all', label: 'All Tasks' },
  { value: 'todo', label: 'To Do' },
  { value: 'inprogress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
]

const customStyles: StylesConfig<Option> = {
  control: (base) => ({
    ...base,
    height: '48px',
    minHeight: '40px',
    borderRadius: '0.5rem',
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    '&:hover': { borderColor: '#9ca3af' },
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? '#3b82f6'
      : state.isFocused
      ? '#f3f4f6'
      : '#ffffff',
    color: state.isSelected ? '#ffffff' : '#1f2937',
    cursor: 'pointer',
    padding: '10px 12px',
    fontSize: '14px',
  }),
  singleValue: (base) => ({ ...base, color: '#374151', fontSize: '14px' }),
  menuList: (base) => ({ ...base, borderRadius: '0.5rem' }),
}

interface FilterProps {
  value: TaskStatus | 'all'
  onChange: (value: TaskStatus | 'all') => void
}

function Filter({ value, onChange }: FilterProps) {
  const selectedOption = options.find((opt) => opt.value === value) || options[0]

  return (
    <div className="w-64">
      <Select
        value={selectedOption}
        options={options}
        onChange={(newValue) => {
          if (newValue && !Array.isArray(newValue)) {
            onChange((newValue as Option).value)
          }
        }}
        styles={customStyles}
        isSearchable={false}
      />
    </div>
  )
}

export default memo(Filter)
