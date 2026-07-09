import { useState } from 'react'
import { Wind } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function WindChillCalculator({ calculator }: Props) {
  const [tempF, setTempF] = useState('20')
  const [windMph, setWindMph] = useState('15')

  const T = parseFloat(tempF) || 0
  const V = parseFloat(windMph) || 0
  const valid = T <= 50 && V >= 3
  const windChill = 35.74 + 0.6215 * T - 35.75 * Math.pow(V, 0.16) + 0.4275 * T * Math.pow(V, 0.16)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Wind className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Temperature (°F)</label>
            <input type="number" value={tempF} onChange={(e) => setTempF(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Wind Speed (mph)</label>
            <input type="number" value={windMph} onChange={(e) => setWindMph(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {valid ? (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
            <p className="text-xs text-[#888888]">Wind Chill</p>
            <p className="text-3xl font-light text-[#4f46e5]">{windChill.toFixed(1)}°F</p>
            <p className="text-sm text-[#888888] mt-1">({((windChill - 32) * 5 / 9).toFixed(1)}°C)</p>
          </div>
        ) : (
          <p className="text-sm text-yellow-500">Wind chill applies at temperatures ≤ 50°F and wind speeds ≥ 3 mph.</p>
        )}
        <p className="text-xs text-[#666] mt-4 mono">WCI = 35.74 + 0.6215T − 35.75(V^0.16) + 0.4275T(V^0.16)</p>
      </div>
    </div>
  )
}
