import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { employeeData } from '../../data/data'

export default function EmployeeChart() {
  return (
    <div className='bg-white rounded-lg border border-gray-200 p-4 sm:p-6 shadow-sm'>
      <h3 className='text-base sm:text-lg font-semibold text-gray-900 mb-4'>
        Employee count 24 months
      </h3>
      <ResponsiveContainer width='100%' height={300}>
        <BarChart data={employeeData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray='3 3' stroke='#e5e7eb' />
          <XAxis 
            dataKey='month' 
            stroke='#6b7280'
            style={{ fontSize: '10px' }}
            angle={-45}
            textAnchor='end'
            height={80}
          />
          <YAxis 
            stroke='#6b7280'
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '12px'
            }}
            formatter={(value: number) => [`${value} people`, 'Employee']}
          />
          <Bar 
            dataKey='employees' 
            fill='#10b981' 
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
