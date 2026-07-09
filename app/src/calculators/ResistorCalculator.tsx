import { useState } from 'react'
import { CircleDot } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const COLORS = ['Black', 'Brown', 'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Violet', 'Gray', 'White']
const MULTIPLIERS: Record<string, number> = {
  Black: 1, Brown: 10, Red: 100, Orange: 1000, Yellow: 10000, Green: 100000, Blue: 1000000, Violet: 10000000, Gold: 0.1, Silver: 0.01,
}
const TOLERANCE: Record<string, string> = { Brown: '±1%', Red: '±2%', Gold: '±5%', Silver: '±10%', None: '±20%' }

const hexColor: Record<string, string> = {
  Black: '#1a1a1a', Brown: '#7c4a2d', Red: '#e11d48', Orange: '#f97316', Yellow: '#eab308',
  Green: '#22c55e', Blue: '#3b82f6', Violet: '#8b5cf6', Gray: '#9ca3af', White: '#f9fafb', Gold: '#d4af37', Silver: '#c0c0c0',
}

const formatOhms = (v: number) => {
  if (v >= 1e6) return `${(v / 1e6).toFixed(2)} MΩ`
  if (v >= 1e3) return `${(v / 1e3).toFixed(2)} kΩ`
  return `${v.toFixed(2)} Ω`
}

export default function ResistorCalculator({ calculator }: Props) {
  const [band1, setBand1] = useState('Brown')
  const [band2, setBand2] = useState('Black')
  const [band3, setBand3] = useState('Red')
  const [band4, setBand4] = useState('Gold')

  const d1 = COLORS.indexOf(band1)
  const d2 = COLORS.indexOf(band2)
  const mult = MULTIPLIERS[band3] || 1
  const resistance = (d1 * 10 + d2) * mult
  const tolerance = TOLERANCE[band4] || '±20%'

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <CircleDot className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Band 1 (1st digit)</label>
            <select value={band1} onChange={(e) => setBand1(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {COLORS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Band 2 (2nd digit)</label>
            <select value={band2} onChange={(e) => setBand2(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {COLORS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Band 3 (Multiplier)</label>
            <select value={band3} onChange={(e) => setBand3(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {Object.keys(MULTIPLIERS).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Band 4 (Tolerance)</label>
            <select value={band4} onChange={(e) => setBand4(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {Object.keys(TOLERANCE).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1 mb-6 h-16 bg-[#1a1a1a] border border-[#222] rounded-xl">
          <div className="w-24 h-4 bg-[#d4a373] rounded-sm flex items-center">
            <div className="w-2 h-4" style={{ backgroundColor: hexColor[band1] }} />
            <div className="w-2 h-4 ml-3" style={{ backgroundColor: hexColor[band2] }} />
            <div className="w-2 h-4 ml-3" style={{ backgroundColor: hexColor[band3] }} />
            <div className="w-2 h-4 ml-4" style={{ backgroundColor: hexColor[band4] || '#d4af37' }} />
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">Resistance</p>
          <p className="text-3xl font-light text-[#4f46e5]">{formatOhms(resistance)}</p>
          <p className="text-sm text-[#888888] mt-1">Tolerance: {tolerance}</p>
        </div>
      </div>
    </div>
  )
}
