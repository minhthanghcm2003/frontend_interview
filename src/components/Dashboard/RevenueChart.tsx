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
    <div className='bg-white rounded-lg border border-gray-200 p-3 sm:p-4 lg:p-6 shadow-sm'>
      <h3 className='text-sm sm:text-base lg:text-lg font-semibold text-gray-900 mb-3 sm:mb-4'>
        Doanh thu 5 năm (Tỷ VNĐ)
      </h3>
      <ResponsiveContainer width='100%' height={250}>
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
            formatter={(value: number) => [`${value} tỷ VNĐ`, 'Doanh thu']}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
