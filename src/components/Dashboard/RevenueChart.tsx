import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { revenueData } from '../../data/data'

export default function RevenueChart() {
  return (
    <div className='bg-white rounded-lg border border-gray-200 p-4 sm:p-6 shadow-sm'>
      <h3 className='text-base sm:text-lg font-semibold text-gray-900 mb-4'>
        5-Year Revenue (Billion VND)
      </h3>
      <ResponsiveContainer width='100%' height={300}>
        <LineChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray='3 3' stroke='#e5e7eb' />
          <Line
            type='monotone'
            dataKey='revenue'
            stroke='#3b82f6'
            strokeWidth={3}
            dot={{ fill: '#3b82f6', r: 5 }}
            activeDot={{ r: 7 }}
          />
          <XAxis dataKey='year' stroke='#6b7280' style={{ fontSize: '12px' }} />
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
              fontSize: '12px',
            }}
            formatter={(value: number) => [`${value} billion VNĐ`, 'Revenue']}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
