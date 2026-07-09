import { useState } from 'react'
import { Flame } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function BTUCalculator({ calculator }: Props) {
  const [sqft, setSqft] = useState('300')
  const [ceilingHeight, setCeilingHeight] = useState('8')
  const [insulation, setInsulation] = useState('average')
  const [sunExposure, setSunExposure] = useState('average')

  const area = parseFloat(sqft) || 0
  const height = parseFloat(ceilingHeight) || 8

  const insulationFactor: Record<string, number> = { poor: 1.3, average: 1.0, good: 0.85 }
  const sunFactor: Record<string, number> = { shaded: 0.9, average: 1.0, sunny: 1.15 }

  const baseBTU = area * 25 * (height / 8)
  const btu = baseBTU * insulationFactor[insulation] * sunFactor[sunExposure]
  const tons = btu / 12000

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Flame className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Room Size (sq ft)</label>
            <input type="number" value={sqft} onChange={(e) => setSqft(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Ceiling Height (ft)</label>
            <input type="number" value={ceilingHeight} onChange={(e) => setCeilingHeight(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Insulation Quality</label>
            <select value={insulation} onChange={(e) => setInsulation(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="poor">Poor</option>
              <option value="average">Average</option>
              <option value="good">Good</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Sun Exposure</label>
            <select value={sunExposure} onChange={(e) => setSunExposure(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="shaded">Shaded</option>
              <option value="average">Average</option>
              <option value="sunny">Sunny</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Required BTU/hr</p>
            <p className="text-2xl font-light text-[#4f46e5]">{Math.round(btu).toLocaleString()}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Equivalent Tons</p>
            <p className="text-2xl font-light text-[#7c3aed]">{tons.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
