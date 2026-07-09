import { useState } from 'react'
import { Droplets } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function DewPointCalculator({ calculator }: Props) {
  const [tempF, setTempF] = useState('75')
  const [humidity, setHumidity] = useState('50')

  const tempC = ((parseFloat(tempF) || 0) - 32) * (5 / 9)
  const rh = parseFloat(humidity) || 0

  const a = 17.27
  const b = 237.7
  const alpha = (a * tempC) / (b + tempC) + Math.log(Math.max(rh, 0.01) / 100)
  const dewPointC = (b * alpha) / (a - alpha)
  const dewPointF = dewPointC * (9 / 5) + 32

  const comfort = () => {
    if (dewPointF < 55) return { label: 'Dry and comfortable', color: 'text-[#22c55e]' }
    if (dewPointF < 60) return { label: 'Comfortable', color: 'text-[#22c55e]' }
    if (dewPointF < 65) return { label: 'Slightly humid', color: 'text-yellow-400' }
    if (dewPointF < 70) return { label: 'Humid', color: 'text-orange-400' }
    if (dewPointF < 75) return { label: 'Very humid', color: 'text-red-400' }
    return { label: 'Oppressive', color: 'text-red-600' }
  }
  const c = comfort()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Droplets className="w-5 h-5 text-[#4f46e5]" />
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
          <p className="text-xs text-[#888888]">Dew Point</p>
          <p className="text-3xl font-light text-[#4f46e5]">{dewPointF.toFixed(1)}°F</p>
          <p className="text-sm text-[#888888] mt-1">({dewPointC.toFixed(1)}°C)</p>
          <p className={`text-sm mt-2 ${c.color}`}>{c.label}</p>
        </div>
      </div>
    </div>
  )
}
