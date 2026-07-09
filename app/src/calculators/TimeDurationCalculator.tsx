import { useState } from 'react'
import { Timer } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function TimeDurationCalculator({ calculator }: Props) {
  const [startDate, setStartDate] = useState('2026-07-09')
  const [startTime, setStartTime] = useState('09:00')
  const [endDate, setEndDate] = useState('2026-07-09')
  const [endTime, setEndTime] = useState('17:30')

  const start = new Date(`${startDate}T${startTime}`)
  const end = new Date(`${endDate}T${endTime}`)
  const diffMs = end.getTime() - start.getTime()
  const valid = !isNaN(diffMs) && diffMs >= 0

  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const totalHours = diffMs / 3600000

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Timer className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Start</h3>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)}
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] text-sm focus:border-[#4f46e5] focus:outline-none" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">End</h3>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)}
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] text-sm focus:border-[#4f46e5] focus:outline-none" />
            </div>
          </div>
        </div>

        {valid ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Days</p>
              <p className="text-xl font-light text-[#4f46e5]">{days}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Hours</p>
              <p className="text-xl font-light text-[#f0f0f0]">{hours}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Minutes</p>
              <p className="text-xl font-light text-[#f0f0f0]">{minutes}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Total Hours</p>
              <p className="text-xl font-light text-[#7c3aed]">{totalHours.toFixed(2)}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-red-400">End time must be after start time.</p>
        )}
      </div>
    </div>
  )
}
