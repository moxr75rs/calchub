import { useState } from 'react'
import { Activity } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function OhmsLawCalculator({ calculator }: Props) {
  const [voltage, setVoltage] = useState('')
  const [current, setCurrent] = useState('2')
  const [resistance, setResistance] = useState('60')
  const [solveFor, setSolveFor] = useState<'voltage' | 'current' | 'resistance'>('voltage')

  const v = parseFloat(voltage)
  const i = parseFloat(current)
  const r = parseFloat(resistance)

  let result: number | null = null
  let label = ''
  let unit = ''
  if (solveFor === 'voltage') {
    result = i * r
    label = 'Voltage'
    unit = 'V'
  } else if (solveFor === 'current') {
    result = r !== 0 ? v / r : null
    label = 'Current'
    unit = 'A'
  } else {
    result = i !== 0 ? v / i : null
    label = 'Resistance'
    unit = 'Ω'
  }

  const power = solveFor === 'voltage' && result !== null ? result * i : solveFor === 'current' && result !== null ? v * result : v * i

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Activity className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm text-[#888888] mb-2">Solve For</label>
          <div className="flex gap-2">
            {(['voltage', 'current', 'resistance'] as const).map((s) => (
              <button key={s} onClick={() => setSolveFor(s)}
                className={`px-4 py-2 text-sm rounded-lg capitalize transition-colors ${
                  solveFor === s ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
                }`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {solveFor !== 'voltage' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Voltage (V)</label>
              <input type="number" value={voltage} onChange={(e) => setVoltage(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
          {solveFor !== 'current' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Current (A)</label>
              <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
          {solveFor !== 'resistance' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Resistance (Ω)</label>
              <input type="number" value={resistance} onChange={(e) => setResistance(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">{label}</p>
            <p className="text-2xl font-light text-[#4f46e5]">{result !== null && !isNaN(result) ? `${result.toFixed(3)} ${unit}` : '—'}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Power (P = V × I)</p>
            <p className="text-2xl font-light text-[#7c3aed]">{!isNaN(power) ? `${power.toFixed(3)} W` : '—'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
