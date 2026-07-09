import { useState } from 'react'
import { Building2 } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function ConcreteCalculator({ calculator }: Props) {
  const [length, setLength] = useState('10')
  const [width, setWidth] = useState('10')
  const [depthIn, setDepthIn] = useState('4')
  const [pricePerYard, setPricePerYard] = useState('150')

  const l = parseFloat(length) || 0
  const w = parseFloat(width) || 0
  const dFt = (parseFloat(depthIn) || 0) / 12
  const cubicFeet = l * w * dFt
  const cubicYards = cubicFeet / 27
  const bags60 = cubicFeet / 0.45 // ~0.45 cu ft per 60lb bag
  const bags80 = cubicFeet / 0.6 // ~0.6 cu ft per 80lb bag
  const cost = cubicYards * (parseFloat(pricePerYard) || 0)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Building2 className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Length (ft)</label>
            <input type="number" value={length} onChange={(e) => setLength(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Width (ft)</label>
            <input type="number" value={width} onChange={(e) => setWidth(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Depth (in)</label>
            <input type="number" value={depthIn} onChange={(e) => setDepthIn(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Price / Cubic Yard ($)</label>
            <input type="number" value={pricePerYard} onChange={(e) => setPricePerYard(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Cubic Feet</p>
            <p className="text-xl font-light text-[#f0f0f0]">{cubicFeet.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Cubic Yards</p>
            <p className="text-xl font-light text-[#4f46e5]">{cubicYards.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">60lb Bags</p>
            <p className="text-xl font-light text-[#7c3aed]">{Math.ceil(bags60)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">80lb Bags</p>
            <p className="text-xl font-light text-[#7c3aed]">{Math.ceil(bags80)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Est. Cost</p>
            <p className="text-xl font-light text-[#22c55e]">${cost.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
