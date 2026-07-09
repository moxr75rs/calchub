import { useState } from 'react'
import { Square } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function SquareFootageCalculator({ calculator }: Props) {
  const [shape, setShape] = useState<'rect' | 'circle' | 'triangle'>('rect')
  const [length, setLength] = useState('12')
  const [width, setWidth] = useState('10')
  const [radius, setRadius] = useState('6')
  const [base, setBase] = useState('10')
  const [heightT, setHeightT] = useState('8')
  const [pricePerSqft, setPricePerSqft] = useState('')

  const area =
    shape === 'rect' ? (parseFloat(length) || 0) * (parseFloat(width) || 0) :
    shape === 'circle' ? Math.PI * Math.pow(parseFloat(radius) || 0, 2) :
    0.5 * (parseFloat(base) || 0) * (parseFloat(heightT) || 0)

  const cost = area * (parseFloat(pricePerSqft) || 0)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Square className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          {(['rect', 'circle', 'triangle'] as const).map((s) => (
            <button key={s} onClick={() => setShape(s)}
              className={`px-4 py-2 text-sm rounded-lg capitalize transition-colors ${
                shape === s ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
              }`}>
              {s === 'rect' ? 'Rectangle' : s}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {shape === 'rect' && (
            <>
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
            </>
          )}
          {shape === 'circle' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Radius (ft)</label>
              <input type="number" value={radius} onChange={(e) => setRadius(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
          {shape === 'triangle' && (
            <>
              <div>
                <label className="block text-sm text-[#888888] mb-2">Base (ft)</label>
                <input type="number" value={base} onChange={(e) => setBase(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-[#888888] mb-2">Height (ft)</label>
                <input type="number" value={heightT} onChange={(e) => setHeightT(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
              </div>
            </>
          )}
          <div>
            <label className="block text-sm text-[#888888] mb-2">Price per Sq Ft ($) — optional</label>
            <input type="number" value={pricePerSqft} onChange={(e) => setPricePerSqft(e.target.value)} placeholder="0.00"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total Area</p>
            <p className="text-xl font-light text-[#4f46e5]">{area.toFixed(2)} sq ft</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Estimated Cost</p>
            <p className="text-xl font-light text-[#22c55e]">${cost.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
