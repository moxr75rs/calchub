import { useState } from 'react'
import { Trees } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function MulchCalculator({ calculator }: Props) {
  const [area, setArea] = useState('300')
  const [depthIn, setDepthIn] = useState('3')
  const [pricePerYard, setPricePerYard] = useState('40')

  const a = parseFloat(area) || 0
  const dFt = (parseFloat(depthIn) || 0) / 12
  const cubicFeet = a * dFt
  const cubicYards = cubicFeet / 27
  const bags2cf = cubicFeet / 2 // typical 2 cu ft bags
  const cost = cubicYards * (parseFloat(pricePerYard) || 0)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Trees className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Area (sq ft)</label>
            <input type="number" value={area} onChange={(e) => setArea(e.target.value)}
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

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Cubic Feet</p>
            <p className="text-xl font-light text-[#f0f0f0]">{cubicFeet.toFixed(1)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Cubic Yards</p>
            <p className="text-xl font-light text-[#4f46e5]">{cubicYards.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">2 cu ft Bags</p>
            <p className="text-xl font-light text-[#7c3aed]">{Math.ceil(bags2cf)}</p>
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
