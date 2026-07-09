import { useState } from 'react'
import { Gauge } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function HorsepowerCalculator({ calculator }: Props) {
  const [torque, setTorque] = useState('300')
  const [rpm, setRpm] = useState('4000')

  const t = parseFloat(torque) || 0
  const r = parseFloat(rpm) || 0
  const hp = (t * r) / 5252
  const kw = hp * 0.7457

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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Torque (lb-ft)</label>
            <input type="number" value={torque} onChange={(e) => setTorque(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Engine Speed (RPM)</label>
            <input type="number" value={rpm} onChange={(e) => setRpm(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Horsepower</p>
            <p className="text-2xl font-light text-[#4f46e5]">{hp.toFixed(1)} hp</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Kilowatts</p>
            <p className="text-2xl font-light text-[#7c3aed]">{kw.toFixed(1)} kW</p>
          </div>
        </div>
        <p className="text-xs text-[#666] mt-4 mono">HP = Torque × RPM / 5252</p>
      </div>
    </div>
  )
}
