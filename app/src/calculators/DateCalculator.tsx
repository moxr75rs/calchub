import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function DateCalculator({ calculator }: Props) {
  const [startDate, setStartDate] = useState('')
  const [days, setDays] = useState('')
  const [mode, setMode] = useState<'add' | 'diff'>('add')
  const [endDate, setEndDate] = useState('')

  const calculate = () => {
    if (mode === 'add') {
      const start = new Date(startDate)
      const d = parseInt(days)
      if (!startDate || isNaN(d)) return null
      const result = new Date(start)
      result.setDate(result.getDate() + d)
      return { result, dayOfWeek: result.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }
    } else {
      const start = new Date(startDate)
      const end = new Date(endDate)
      if (!startDate || !endDate) return null
      const diffTime = Math.abs(end.getTime() - start.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return { diffDays, result: null, dayOfWeek: '' }
    }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <CalendarDays className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button onClick={() => setMode('add')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${mode === 'add' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888]'}`}>
            Add/Subtract Days
          </button>
          <button onClick={() => setMode('diff')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${mode === 'diff' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888]'}`}>
            Days Between
          </button>
        </div>

        {mode === 'add' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm text-[#888888] mb-2">Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-[#888888] mb-2">Days to Add/Subtract</label>
              <input type="number" value={days} onChange={(e) => setDays(e.target.value)} placeholder="30"
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm text-[#888888] mb-2">Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-[#888888] mb-2">End Date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          </div>
        )}

        {result && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
            {mode === 'add' ? (
              <>
                <p className="text-sm text-[#888888] mb-2">Result Date</p>
                <p className="text-2xl font-light text-[#4f46e5]">{result.dayOfWeek}</p>
              </>
            ) : (
              <>
                <p className="text-sm text-[#888888] mb-2">Days Between</p>
                <p className="text-4xl font-light text-[#4f46e5]">{(result as { diffDays: number }).diffDays} days</p>
                <p className="text-xs text-[#888888] mt-2">~{((result as { diffDays: number }).diffDays / 30.44).toFixed(1)} months or ~{((result as { diffDays: number }).diffDays / 365.25).toFixed(1)} years</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
