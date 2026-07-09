import { useState } from 'react'
import { Clock, Plus, Minus } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function TimeCalculator({ calculator }: Props) {
  const [hours1, setHours1] = useState('')
  const [minutes1, setMinutes1] = useState('')
  const [seconds1, setSeconds1] = useState('')
  const [hours2, setHours2] = useState('')
  const [minutes2, setMinutes2] = useState('')
  const [seconds2, setSeconds2] = useState('')
  const [operation, setOperation] = useState<'add' | 'subtract'>('add')

  const calculate = () => {
    const t1 = (parseFloat(hours1) || 0) * 3600 + (parseFloat(minutes1) || 0) * 60 + (parseFloat(seconds1) || 0)
    const t2 = (parseFloat(hours2) || 0) * 3600 + (parseFloat(minutes2) || 0) * 60 + (parseFloat(seconds2) || 0)

    if (t1 === 0 && t2 === 0) return null

    const total = operation === 'add' ? t1 + t2 : Math.abs(t1 - t2)
    const h = Math.floor(total / 3600)
    const m = Math.floor((total % 3600) / 60)
    const s = Math.floor(total % 60)
    const decimal = total / 3600

    return { total, h, m, s, decimal }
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

        {/* First Time */}
        <div className="mb-4">
          <label className="block text-sm text-[#888888] mb-2">Time 1</label>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <input type="number" value={hours1} onChange={(e) => setHours1(e.target.value)} placeholder="Hours"
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            </div>
            <div>
              <input type="number" value={minutes1} onChange={(e) => setMinutes1(e.target.value)} placeholder="Min" min="0" max="59"
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            </div>
            <div>
              <input type="number" value={seconds1} onChange={(e) => setSeconds1(e.target.value)} placeholder="Sec" min="0" max="59"
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          </div>
        </div>

        {/* Operation */}
        <div className="flex gap-2 mb-4">
          <button onClick={() => setOperation('add')}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${operation === 'add' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888]'}`}>
            <Plus className="w-4 h-4" /> Add
          </button>
          <button onClick={() => setOperation('subtract')}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${operation === 'subtract' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888]'}`}>
            <Minus className="w-4 h-4" /> Subtract
          </button>
        </div>

        {/* Second Time */}
        <div className="mb-6">
          <label className="block text-sm text-[#888888] mb-2">Time 2</label>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <input type="number" value={hours2} onChange={(e) => setHours2(e.target.value)} placeholder="Hours"
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            </div>
            <div>
              <input type="number" value={minutes2} onChange={(e) => setMinutes2(e.target.value)} placeholder="Min" min="0" max="59"
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            </div>
            <div>
              <input type="number" value={seconds2} onChange={(e) => setSeconds2(e.target.value)} placeholder="Sec" min="0" max="59"
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          </div>
        </div>

        {result && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
            <p className="text-sm text-[#888888] mb-2">Result</p>
            <p className="text-3xl font-light text-[#4f46e5] mono">
              {result.h}:{String(result.m).padStart(2, '0')}:{String(result.s).padStart(2, '0')}
            </p>
            <p className="text-xs text-[#888888] mt-2">{result.decimal.toFixed(4)} hours</p>
          </div>
        )}
      </div>
    </div>
  )
}
