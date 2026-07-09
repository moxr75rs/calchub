import { useState } from 'react'
import { Thermometer } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function HeatIndexCalculator({ calculator }: Props) {
  const [tempF, setTempF] = useState('90')
  const [humidity, setHumidity] = useState('60')

  const T = parseFloat(tempF) || 0
  const R = parseFloat(humidity) || 0

  // Simple formula for initial estimate
  let hi = 0.5 * (T + 61 + (T - 68) * 1.2 + R * 0.094)

  // If average of hi and T >= 80, use full Rothfusz regression
  if ((hi + T) / 2 >= 80) {
    hi =
      -42.379 +
      2.04901523 * T +
      10.14333127 * R -
      0.22475541 * T * R -
      0.00683783 * T * T -
      0.05481717 * R * R +
      0.00122874 * T * T * R +
      0.00085282 * T * R * R -
      0.00000199 * T * T * R * R
  }

  const category = () => {
    if (hi < 80) return { label: 'No significant risk', color: 'text-[#22c55e]' }
    if (hi < 91) return { label: 'Caution', color: 'text-yellow-400' }
    if (hi < 103) return { label: 'Extreme Caution', color: 'text-orange-400' }
    if (hi < 125) return { label: 'Danger', color: 'text-red-400' }
    return { label: 'Extreme Danger', color: 'text-red-600' }
  }
  const c = category()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Thermometer className="w-5 h-5 text-[#4f46e5]" />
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
            <label className="block text-sm text-[#888888] mb-2">Relative Humidity (%)</label>
            <input type="number" value={humidity} onChange={(e) => setHumidity(e.target.value)} min="0" max="100"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">Heat Index (Feels Like)</p>
          <p className="text-3xl font-light text-[#4f46e5]">{hi.toFixed(1)}°F</p>
          <p className={`text-sm mt-2 ${c.color}`}>{c.label}</p>
        </div>
      </div>
    </div>
  )
}
