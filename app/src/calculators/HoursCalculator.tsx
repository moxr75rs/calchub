import { useState } from 'react'
import { Clock } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const toMinutes = (t: string) => {
  if (!t) return null
  const [h, m] = t.split(':').map(Number)
  if (isNaN(h) || isNaN(m)) return null
  return h * 60 + m
}

export default function HoursCalculator({ calculator }: Props) {
  const [start, setStart] = useState('09:00')
  const [end, setEnd] = useState('17:30')
  const [breakMin, setBreakMin] = useState('30')
  const [rate, setRate] = useState('')

  const calculate = () => {
    const s = toMinutes(start)
    const e = toMinutes(end)
    if (s === null || e === null) return null
    let total = e - s
    if (total < 0) total += 24 * 60
    total -= parseFloat(breakMin) || 0
    if (total < 0) total = 0
    const regular = Math.min(total, 8 * 60)
    const overtime = Math.max(0, total - 8 * 60)
    const r = parseFloat(rate) || 0
    const pay = (regular / 60) * r + (overtime / 60) * r * 1.5
    return { totalHrs: total / 60, regularHrs: regular / 60, overtimeHrs: overtime / 60, pay }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Clock className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Start Time</label>
            <input type="time" value={start} onChange={(e) => setStart(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">End Time</label>
            <input type="time" value={end} onChange={(e) => setEnd(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Break (minutes)</label>
            <input type="number" value={breakMin} onChange={(e) => setBreakMin(e.target.value)} min="0"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Hourly Rate ($) — optional</label>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="0.00" step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Total Hours</p>
              <p className="text-xl font-light text-[#4f46e5]">{result.totalHrs.toFixed(2)}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Regular</p>
              <p className="text-xl font-light text-[#f0f0f0]">{result.regularHrs.toFixed(2)}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Overtime</p>
              <p className="text-xl font-light text-[#7c3aed]">{result.overtimeHrs.toFixed(2)}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Est. Pay</p>
              <p className="text-xl font-light text-[#22c55e]">${result.pay.toFixed(2)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
