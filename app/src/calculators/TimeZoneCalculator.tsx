import { useState } from 'react'
import { Globe } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const ZONES: { label: string; offset: number }[] = [
  { label: 'UTC-12 (Baker Island)', offset: -12 },
  { label: 'UTC-8 (Los Angeles)', offset: -8 },
  { label: 'UTC-7 (Denver)', offset: -7 },
  { label: 'UTC-6 (Chicago)', offset: -6 },
  { label: 'UTC-5 (New York)', offset: -5 },
  { label: 'UTC-3 (Sao Paulo)', offset: -3 },
  { label: 'UTC+0 (London)', offset: 0 },
  { label: 'UTC+1 (Paris/Berlin)', offset: 1 },
  { label: 'UTC+2 (Cairo)', offset: 2 },
  { label: 'UTC+3 (Riyadh/Moscow)', offset: 3 },
  { label: 'UTC+4 (Dubai)', offset: 4 },
  { label: 'UTC+5:30 (Mumbai)', offset: 5.5 },
  { label: 'UTC+8 (Beijing/Singapore)', offset: 8 },
  { label: 'UTC+9 (Tokyo)', offset: 9 },
  { label: 'UTC+10 (Sydney)', offset: 10 },
]

export default function TimeZoneCalculator({ calculator }: Props) {
  const [time, setTime] = useState('12:00')
  const [fromOffset, setFromOffset] = useState('0')
  const [toOffset, setToOffset] = useState('-5')

  const [h, m] = time.split(':').map(Number)
  const diff = parseFloat(toOffset) - parseFloat(fromOffset)
  let totalMinutes = (h || 0) * 60 + (m || 0) + diff * 60
  let dayShift = 0
  while (totalMinutes < 0) { totalMinutes += 24 * 60; dayShift -= 1 }
  while (totalMinutes >= 24 * 60) { totalMinutes -= 24 * 60; dayShift += 1 }
  const resultH = Math.floor(totalMinutes / 60)
  const resultM = Math.round(totalMinutes % 60)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Globe className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Time</label>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">From Zone</label>
            <select value={fromOffset} onChange={(e) => setFromOffset(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {ZONES.map((z) => <option key={z.label} value={z.offset}>{z.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">To Zone</label>
            <select value={toOffset} onChange={(e) => setToOffset(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {ZONES.map((z) => <option key={z.label} value={z.offset}>{z.label}</option>)}
            </select>
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">Converted Time</p>
          <p className="text-3xl font-light text-[#4f46e5]">
            {String(resultH).padStart(2, '0')}:{String(resultM).padStart(2, '0')}
          </p>
          {dayShift !== 0 && (
            <p className="text-xs text-[#888888] mt-1">{dayShift > 0 ? `+${dayShift} day(s)` : `${dayShift} day(s)`}</p>
          )}
        </div>
      </div>
    </div>
  )
}
