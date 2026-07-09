import { useState } from 'react'
import { CalendarClock, Plus, Trash2 } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }
interface Day { id: number; label: string; start: string; end: string; breakMin: string }

const toMinutes = (t: string) => {
  if (!t) return 0
  const [h, m] = t.split(':').map(Number)
  if (isNaN(h) || isNaN(m)) return 0
  return h * 60 + m
}

export default function TimeCardCalculator({ calculator }: Props) {
  const [rate, setRate] = useState('20')
  const [days, setDays] = useState<Day[]>([
    { id: 1, label: 'Monday', start: '09:00', end: '17:00', breakMin: '30' },
    { id: 2, label: 'Tuesday', start: '09:00', end: '17:00', breakMin: '30' },
  ])

  const addDay = () => setDays([...days, { id: Date.now(), label: `Day ${days.length + 1}`, start: '09:00', end: '17:00', breakMin: '30' }])
  const removeDay = (id: number) => setDays(days.filter((d) => d.id !== id))
  const updateDay = (id: number, field: keyof Day, value: string) =>
    setDays(days.map((d) => (d.id === id ? { ...d, [field]: value } : d)))

  const dayHours = (d: Day) => {
    let total = toMinutes(d.end) - toMinutes(d.start)
    if (total < 0) total += 24 * 60
    total -= parseFloat(d.breakMin) || 0
    return Math.max(0, total) / 60
  }

  const totalHours = days.reduce((sum, d) => sum + dayHours(d), 0)
  const pay = totalHours * (parseFloat(rate) || 0)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <CalendarClock className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-4 max-w-xs">
          <label className="block text-sm text-[#888888] mb-2">Hourly Rate ($)</label>
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)}
            className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
        </div>

        <div className="space-y-3 mb-4">
          {days.map((d) => (
            <div key={d.id} className="grid grid-cols-12 gap-2 items-center">
              <input value={d.label} onChange={(e) => updateDay(d.id, 'label', e.target.value)}
                className="col-span-3 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="time" value={d.start} onChange={(e) => updateDay(d.id, 'start', e.target.value)}
                className="col-span-3 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="time" value={d.end} onChange={(e) => updateDay(d.id, 'end', e.target.value)}
                className="col-span-3 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={d.breakMin} onChange={(e) => updateDay(d.id, 'breakMin', e.target.value)} placeholder="Break min"
                className="col-span-2 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <button onClick={() => removeDay(d.id)} className="col-span-1 flex justify-center text-[#888888] hover:text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <button onClick={addDay} className="flex items-center gap-2 text-sm text-[#4f46e5] hover:underline mb-6">
          <Plus className="w-4 h-4" /> Add Day
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total Hours</p>
            <p className="text-xl font-light text-[#4f46e5]">{totalHours.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total Pay</p>
            <p className="text-xl font-light text-[#22c55e]">${pay.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
