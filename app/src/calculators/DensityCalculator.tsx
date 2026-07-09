import { useState } from 'react'
import { Layers } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function DensityCalculator({ calculator }: Props) {
  const [mass, setMass] = useState('500')
  const [volume, setVolume] = useState('200')
  const [massUnit, setMassUnit] = useState('g')
  const [volumeUnit, setVolumeUnit] = useState('cm3')

  const m = parseFloat(mass) || 0
  const v = parseFloat(volume) || 0
  const density = v > 0 ? m / v : 0

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Layers className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Mass</label>
            <input type="number" value={mass} onChange={(e) => setMass(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Mass Unit</label>
            <select value={massUnit} onChange={(e) => setMassUnit(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="g">grams</option>
              <option value="kg">kilograms</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Volume</label>
            <input type="number" value={volume} onChange={(e) => setVolume(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Volume Unit</label>
            <select value={volumeUnit} onChange={(e) => setVolumeUnit(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="cm3">cm³</option>
              <option value="l">liters</option>
              <option value="m3">m³</option>
            </select>
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">Density</p>
          <p className="text-3xl font-light text-[#4f46e5]">{density.toFixed(4)} {massUnit}/{volumeUnit === 'cm3' ? 'cm³' : volumeUnit === 'm3' ? 'm³' : 'L'}</p>
        </div>
        <p className="text-xs text-[#666] mt-4 mono">ρ = m / V</p>
      </div>
    </div>
  )
}
