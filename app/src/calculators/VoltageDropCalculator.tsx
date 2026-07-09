import { useState } from 'react'
import { Zap } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

// Approximate resistance in ohms per 1000 ft (one-way) for common AWG copper wire sizes
const AWG_RESISTANCE: Record<string, number> = {
  '14': 2.525, '12': 1.588, '10': 0.999, '8': 0.628, '6': 0.395, '4': 0.249, '2': 0.156, '1/0': 0.0983,
}

export default function VoltageDropCalculator({ calculator }: Props) {
  const [voltage, setVoltage] = useState('120')
  const [current, setCurrent] = useState('15')
  const [length, setLength] = useState('100')
  const [gauge, setGauge] = useState('12')
  const [phase, setPhase] = useState<'single' | 'three'>('single')

  const v = parseFloat(voltage) || 0
  const i = parseFloat(current) || 0
  const lenFt = parseFloat(length) || 0
  const rPerKft = AWG_RESISTANCE[gauge]
  const multiplier = phase === 'single' ? 2 : Math.sqrt(3)
  const drop = (multiplier * i * rPerKft * lenFt) / 1000
  const dropPct = v > 0 ? (drop / v) * 100 : 0
  const endVoltage = v - drop

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Zap className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Voltage (V)</label>
            <input type="number" value={voltage} onChange={(e) => setVoltage(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Current (A)</label>
            <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">One-Way Length (ft)</label>
            <input type="number" value={length} onChange={(e) => setLength(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Wire Gauge (AWG)</label>
            <select value={gauge} onChange={(e) => setGauge(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {Object.keys(AWG_RESISTANCE).map((g) => <option key={g} value={g}>{g} AWG</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Phase</label>
            <select value={phase} onChange={(e) => setPhase(e.target.value as 'single' | 'three')}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="single">Single Phase</option>
              <option value="three">Three Phase</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Voltage Drop</p>
            <p className="text-xl font-light text-[#4f46e5]">{drop.toFixed(2)} V</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Drop Percentage</p>
            <p className={`text-xl font-light ${dropPct > 3 ? 'text-red-400' : 'text-[#22c55e]'}`}>{dropPct.toFixed(2)}%</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Voltage at Load</p>
            <p className="text-xl font-light text-[#f0f0f0]">{endVoltage.toFixed(2)} V</p>
          </div>
        </div>
        <p className="text-xs text-[#666] mt-4">NEC recommends keeping voltage drop under 3% for branch circuits.</p>
      </div>
    </div>
  )
}
