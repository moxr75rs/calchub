import { useState } from 'react'
import { Lightbulb } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function ElectricityCalculator({ calculator }: Props) {
  const [watts, setWatts] = useState('1500')
  const [hoursPerDay, setHoursPerDay] = useState('4')
  const [pricePerKwh, setPricePerKwh] = useState('0.15')
  const [days, setDays] = useState('30')

  const w = parseFloat(watts) || 0
  const h = parseFloat(hoursPerDay) || 0
  const price = parseFloat(pricePerKwh) || 0
  const d = parseFloat(days) || 0

  const kwhPerDay = (w * h) / 1000
  const kwhTotal = kwhPerDay * d
  const costTotal = kwhTotal * price
  const costPerDay = kwhPerDay * price

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Lightbulb className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Power (Watts)</label>
            <input type="number" value={watts} onChange={(e) => setWatts(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Hours per Day</label>
            <input type="number" value={hoursPerDay} onChange={(e) => setHoursPerDay(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Price per kWh ($)</label>
            <input type="number" value={pricePerKwh} onChange={(e) => setPricePerKwh(e.target.value)} step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Number of Days</label>
            <input type="number" value={days} onChange={(e) => setDays(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">kWh / Day</p>
            <p className="text-xl font-light text-[#f0f0f0]">{kwhPerDay.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total kWh</p>
            <p className="text-xl font-light text-[#4f46e5]">{kwhTotal.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Cost / Day</p>
            <p className="text-xl font-light text-[#7c3aed]">${costPerDay.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total Cost</p>
            <p className="text-xl font-light text-[#22c55e]">${costTotal.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
