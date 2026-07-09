import { useState } from 'react'
import { Weight } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function MassCalculator({ calculator }: Props) {
  const [density, setDensity] = useState('1.0')
  const [volume, setVolume] = useState('500')

  const rho = parseFloat(density) || 0
  const v = parseFloat(volume) || 0
  const mass = rho * v

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Weight className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Density (g/cm³)</label>
            <input type="number" value={density} onChange={(e) => setDensity(e.target.value)} step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Volume (cm³)</label>
            <input type="number" value={volume} onChange={(e) => setVolume(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">Mass</p>
          <p className="text-3xl font-light text-[#4f46e5]">{mass.toFixed(2)} g</p>
          <p className="text-sm text-[#888888] mt-1">({(mass / 1000).toFixed(4)} kg)</p>
        </div>
        <p className="text-xs text-[#666] mt-4 mono">m = ρ × V</p>
      </div>
    </div>
  )
}
