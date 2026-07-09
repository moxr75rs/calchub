import { useState } from 'react'
import { Weight } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const PLANETS: { name: string; gravity: number }[] = [
  { name: 'Mercury', gravity: 0.378 },
  { name: 'Venus', gravity: 0.907 },
  { name: 'Earth', gravity: 1.0 },
  { name: 'Moon', gravity: 0.166 },
  { name: 'Mars', gravity: 0.377 },
  { name: 'Jupiter', gravity: 2.36 },
  { name: 'Saturn', gravity: 0.916 },
  { name: 'Uranus', gravity: 0.889 },
  { name: 'Neptune', gravity: 1.12 },
  { name: 'Pluto', gravity: 0.071 },
]

export default function WeightCalculator({ calculator }: Props) {
  const [weight, setWeight] = useState('70')
  const [unit, setUnit] = useState<'kg' | 'lb'>('kg')

  const w = parseFloat(weight) || 0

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
            <label className="block text-sm text-[#888888] mb-2">Your Weight on Earth</label>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Unit</label>
            <select value={unit} onChange={(e) => setUnit(e.target.value as 'kg' | 'lb')}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="kg">Kilograms</option>
              <option value="lb">Pounds</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {PLANETS.map((p) => (
            <div key={p.name} className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">{p.name}</p>
              <p className="text-lg font-light text-[#4f46e5]">{(w * p.gravity).toFixed(1)} {unit}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
