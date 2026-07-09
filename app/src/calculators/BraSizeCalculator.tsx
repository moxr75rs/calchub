import { useState } from 'react'
import { Ruler } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function BraSizeCalculator({ calculator }: Props) {
  const [band, setBand] = useState('34')
  const [bust, setBust] = useState('36')
  const [unit, setUnit] = useState<'in' | 'cm'>('in')

  const calculate = () => {
    let b = parseFloat(band)
    let bu = parseFloat(bust)
    if (!b || !bu) return null
    if (unit === 'cm') {
      b = b / 2.54
      bu = bu / 2.54
    }
    // round band to nearest even number
    let bandSize = Math.round(b / 2) * 2
    if (bandSize % 2 !== 0) bandSize += 1
    const diff = Math.round(bu - b)
    const cups = ['AA', 'A', 'B', 'C', 'D', 'DD/E', 'DDD/F', 'G', 'H', 'I', 'J']
    const cupIndex = Math.max(0, Math.min(cups.length - 1, diff))
    return { bandSize, cup: cups[cupIndex], diff }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Ruler className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Band Measurement</label>
            <input type="number" value={band} onChange={(e) => setBand(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Bust Measurement</label>
            <input type="number" value={bust} onChange={(e) => setBust(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Unit</label>
            <select value={unit} onChange={(e) => setUnit(e.target.value as 'in' | 'cm')}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="in">Inches</option>
              <option value="cm">Centimeters</option>
            </select>
          </div>
        </div>

        {result && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
            <p className="text-xs text-[#888888]">Estimated Bra Size</p>
            <p className="text-3xl font-light text-[#4f46e5]">{result.bandSize}{result.cup}</p>
            <p className="text-xs text-[#666] mt-2">Measurements can vary between brands — use as a starting point.</p>
          </div>
        )}
      </div>
    </div>
  )
}
