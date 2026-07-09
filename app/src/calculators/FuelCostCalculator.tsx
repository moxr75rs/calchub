import { useState } from 'react'
import { Fuel } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function FuelCostCalculator({ calculator }: Props) {
  const [distance, setDistance] = useState('300')
  const [mpg, setMpg] = useState('28')
  const [price, setPrice] = useState('3.50')

  const d = parseFloat(distance) || 0
  const m = parseFloat(mpg) || 0
  const p = parseFloat(price) || 0
  const gallons = m > 0 ? d / m : 0
  const cost = gallons * p
  const costPerMile = d > 0 ? cost / d : 0

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Fuel className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Trip Distance (miles)</label>
            <input type="number" value={distance} onChange={(e) => setDistance(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Fuel Economy (MPG)</label>
            <input type="number" value={mpg} onChange={(e) => setMpg(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Price per Gallon ($)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Gallons Needed</p>
            <p className="text-xl font-light text-[#f0f0f0]">{gallons.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total Fuel Cost</p>
            <p className="text-xl font-light text-[#4f46e5]">${cost.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Cost per Mile</p>
            <p className="text-xl font-light text-[#7c3aed]">${costPerMile.toFixed(3)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
