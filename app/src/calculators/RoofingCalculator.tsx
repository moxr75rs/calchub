import { useState } from 'react'
import { Hammer } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const PITCH_FACTOR: Record<string, number> = {
  '3/12': 1.031, '4/12': 1.054, '5/12': 1.083, '6/12': 1.118, '7/12': 1.158,
  '8/12': 1.202, '9/12': 1.25, '10/12': 1.302, '12/12': 1.414,
}

export default function RoofingCalculator({ calculator }: Props) {
  const [length, setLength] = useState('40')
  const [width, setWidth] = useState('30')
  const [pitch, setPitch] = useState('6/12')
  const [wastePct, setWastePct] = useState('10')

  const footprint = (parseFloat(length) || 0) * (parseFloat(width) || 0)
  const roofArea = footprint * PITCH_FACTOR[pitch]
  const withWaste = roofArea * (1 + (parseFloat(wastePct) || 0) / 100)
  const squares = withWaste / 100
  const bundles = squares * 3 // typical 3 bundles per square

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Hammer className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Building Length (ft)</label>
            <input type="number" value={length} onChange={(e) => setLength(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Building Width (ft)</label>
            <input type="number" value={width} onChange={(e) => setWidth(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Roof Pitch</label>
            <select value={pitch} onChange={(e) => setPitch(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {Object.keys(PITCH_FACTOR).map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Waste (%)</label>
            <input type="number" value={wastePct} onChange={(e) => setWastePct(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Roof Area</p>
            <p className="text-xl font-light text-[#f0f0f0]">{roofArea.toFixed(0)} sq ft</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">With Waste</p>
            <p className="text-xl font-light text-[#4f46e5]">{withWaste.toFixed(0)} sq ft</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Roofing Squares</p>
            <p className="text-xl font-light text-[#7c3aed]">{squares.toFixed(1)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Shingle Bundles</p>
            <p className="text-xl font-light text-[#22c55e]">{Math.ceil(bundles)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
