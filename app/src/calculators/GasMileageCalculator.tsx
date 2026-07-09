import { useState } from 'react'
import { Gauge } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function GasMileageCalculator({ calculator }: Props) {
  const [miles, setMiles] = useState('300')
  const [gallons, setGallons] = useState('10')
  const [pricePerGallon, setPricePerGallon] = useState('3.50')

  const mi = parseFloat(miles) || 0
  const gal = parseFloat(gallons) || 0
  const mpg = gal > 0 ? mi / gal : 0
  const l100km = mpg > 0 ? 235.215 / mpg : 0
  const costPerMile = mpg > 0 ? (parseFloat(pricePerGallon) || 0) / mpg : 0

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Gauge className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Miles Driven</label>
            <input type="number" value={miles} onChange={(e) => setMiles(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Gallons Used</label>
            <input type="number" value={gallons} onChange={(e) => setGallons(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Price per Gallon ($)</label>
            <input type="number" value={pricePerGallon} onChange={(e) => setPricePerGallon(e.target.value)} step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Miles per Gallon</p>
            <p className="text-xl font-light text-[#4f46e5]">{mpg.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">L/100km</p>
            <p className="text-xl font-light text-[#7c3aed]">{l100km.toFixed(2)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Cost per Mile</p>
            <p className="text-xl font-light text-[#22c55e]">${costPerMile.toFixed(3)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
