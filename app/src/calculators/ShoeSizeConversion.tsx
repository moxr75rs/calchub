import { useState } from 'react'
import { Footprints } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

// Base: US Men's size -> approximate other systems
const rows = [
  { us: 6, uk: 5.5, eu: 38.5, cm: 24 },
  { us: 6.5, uk: 6, eu: 39, cm: 24.5 },
  { us: 7, uk: 6.5, eu: 40, cm: 25 },
  { us: 7.5, uk: 7, eu: 40.5, cm: 25.5 },
  { us: 8, uk: 7.5, eu: 41, cm: 26 },
  { us: 8.5, uk: 8, eu: 42, cm: 26.5 },
  { us: 9, uk: 8.5, eu: 42.5, cm: 27 },
  { us: 9.5, uk: 9, eu: 43, cm: 27.5 },
  { us: 10, uk: 9.5, eu: 44, cm: 28 },
  { us: 10.5, uk: 10, eu: 44.5, cm: 28.5 },
  { us: 11, uk: 10.5, eu: 45, cm: 29 },
  { us: 11.5, uk: 11, eu: 45.5, cm: 29.5 },
  { us: 12, uk: 11.5, eu: 46, cm: 30 },
  { us: 13, uk: 12.5, eu: 47.5, cm: 31 },
]

export default function ShoeSizeConversion({ calculator }: Props) {
  const [system, setSystem] = useState<'us' | 'uk' | 'eu' | 'cm'>('us')
  const [size, setSize] = useState('9')

  const closest = () => {
    const target = parseFloat(size)
    if (isNaN(target)) return null
    let best = rows[0]
    let bestDiff = Infinity
    for (const row of rows) {
      const diff = Math.abs(row[system] - target)
      if (diff < bestDiff) { bestDiff = diff; best = row }
    }
    return best
  }

  const result = closest()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Footprints className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Size System</label>
            <select value={system} onChange={(e) => setSystem(e.target.value as any)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="us">US (Men's)</option>
              <option value="uk">UK</option>
              <option value="eu">EU</option>
              <option value="cm">Foot Length (cm)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Size Value</label>
            <input type="number" value={size} onChange={(e) => setSize(e.target.value)} step="0.5"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">US</p>
              <p className="text-xl font-light text-[#4f46e5]">{result.us}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">UK</p>
              <p className="text-xl font-light text-[#f0f0f0]">{result.uk}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">EU</p>
              <p className="text-xl font-light text-[#7c3aed]">{result.eu}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Length</p>
              <p className="text-xl font-light text-[#22c55e]">{result.cm} cm</p>
            </div>
          </div>
        )}
        <p className="text-xs text-[#666] mt-4">Approximate — actual sizing varies by brand.</p>
      </div>
    </div>
  )
}
