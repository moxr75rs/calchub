import { useState } from 'react'
import { FlaskConical } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function MolarityCalculator({ calculator }: Props) {
  const [solveFor, setSolveFor] = useState<'molarity' | 'moles' | 'volume'>('molarity')
  const [moles, setMoles] = useState('0.5')
  const [volume, setVolume] = useState('2')
  const [molarity, setMolarity] = useState('0.25')

  const n = parseFloat(moles)
  const v = parseFloat(volume)
  const m = parseFloat(molarity)

  let result: number | null = null
  let label = ''
  let unit = ''
  if (solveFor === 'molarity') { result = v !== 0 ? n / v : null; label = 'Molarity'; unit = 'mol/L' }
  else if (solveFor === 'moles') { result = m * v; label = 'Moles of Solute'; unit = 'mol' }
  else { result = m !== 0 ? n / m : null; label = 'Volume of Solution'; unit = 'L' }

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <FlaskConical className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-6 flex gap-2 flex-wrap">
          {(['molarity', 'moles', 'volume'] as const).map((s) => (
            <button key={s} onClick={() => setSolveFor(s)}
              className={`px-4 py-2 text-sm rounded-lg capitalize transition-colors ${
                solveFor === s ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
              }`}>
              Solve for {s}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {solveFor !== 'moles' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Moles of Solute (mol)</label>
              <input type="number" value={moles} onChange={(e) => setMoles(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
          {solveFor !== 'volume' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Volume of Solution (L)</label>
              <input type="number" value={volume} onChange={(e) => setVolume(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
          {solveFor !== 'molarity' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Molarity (mol/L)</label>
              <input type="number" value={molarity} onChange={(e) => setMolarity(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">{label}</p>
          <p className="text-3xl font-light text-[#4f46e5]">{result !== null && !isNaN(result) ? result.toFixed(4) : '—'} {unit}</p>
        </div>
        <p className="text-xs text-[#666] mt-4 mono">M = moles / liters</p>
      </div>
    </div>
  )
}
