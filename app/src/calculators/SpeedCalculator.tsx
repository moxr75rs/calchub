import { useState } from 'react'
import { Gauge } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function SpeedCalculator({ calculator }: Props) {
  const [solveFor, setSolveFor] = useState<'speed' | 'distance' | 'time'>('speed')
  const [distance, setDistance] = useState('100')
  const [time, setTime] = useState('2')
  const [speed, setSpeed] = useState('50')

  const d = parseFloat(distance)
  const t = parseFloat(time)
  const s = parseFloat(speed)

  let result: number | null = null
  let label = ''
  let unit = ''
  if (solveFor === 'speed') {
    result = t !== 0 ? d / t : null
    label = 'Speed'
    unit = 'mph (or your distance/time unit)'
  } else if (solveFor === 'distance') {
    result = s * t
    label = 'Distance'
    unit = 'miles (or your unit)'
  } else {
    result = s !== 0 ? d / s : null
    label = 'Time'
    unit = 'hours (or your unit)'
  }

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

        <div className="mb-6 flex gap-2">
          {(['speed', 'distance', 'time'] as const).map((s2) => (
            <button key={s2} onClick={() => setSolveFor(s2)}
              className={`px-4 py-2 text-sm rounded-lg capitalize transition-colors ${
                solveFor === s2 ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
              }`}>
              Solve for {s2}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {solveFor !== 'distance' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Distance</label>
              <input type="number" value={distance} onChange={(e) => setDistance(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
          {solveFor !== 'time' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Time (hours)</label>
              <input type="number" value={time} onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
          {solveFor !== 'speed' && (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Speed</label>
              <input type="number" value={speed} onChange={(e) => setSpeed(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">{label}</p>
          <p className="text-3xl font-light text-[#4f46e5]">{result !== null && !isNaN(result) ? result.toFixed(3) : '—'}</p>
          <p className="text-xs text-[#666] mt-1">{unit}</p>
        </div>
      </div>
    </div>
  )
}
