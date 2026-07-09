import { useState } from 'react'
import { Calendar } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default function DayOfTheWeekCalculator({ calculator }: Props) {
  const [date, setDate] = useState('2026-07-09')

  const d = new Date(date + 'T00:00:00')
  const valid = !isNaN(d.getTime())
  const dayName = valid ? DAYS[d.getDay()] : ''
  const dayOfYear = valid
    ? Math.ceil((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 86400000)
    : 0
  const weekNumber = valid ? Math.ceil(dayOfYear / 7) : 0

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Calendar className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-6 max-w-xs">
          <label className="block text-sm text-[#888888] mb-2">Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
        </div>

        {valid ? (
          <>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center mb-4">
              <p className="text-xs text-[#888888]">Day of the Week</p>
              <p className="text-3xl font-light text-[#4f46e5]">{dayName}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Day of Year</p>
                <p className="text-xl font-light text-[#f0f0f0]">{dayOfYear}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Week Number</p>
                <p className="text-xl font-light text-[#7c3aed]">{weekNumber}</p>
              </div>
            </div>
          </>
        ) : (
          <p className="text-sm text-red-400">Please select a valid date.</p>
        )}
      </div>
    </div>
  )
}
