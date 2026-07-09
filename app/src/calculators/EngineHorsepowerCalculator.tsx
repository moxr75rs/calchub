import { useState } from 'react'
import { Gauge } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function EngineHorsepowerCalculator({ calculator }: Props) {
  const [method, setMethod] = useState<'trap' | 'et'>('trap')
  const [weight, setWeight] = useState('3200')
  const [trapSpeed, setTrapSpeed] = useState('95')
  const [et, setEt] = useState('14.5')

  const w = parseFloat(weight) || 0
  const ts = parseFloat(trapSpeed) || 0
  const e = parseFloat(et) || 0

  // Trap speed method: HP = weight * (mph/234)^3
  const hpTrap = w * Math.pow(ts / 234, 3)
  // ET method: HP = weight / (ET/6.290)^3
  const hpEt = e > 0 ? w / Math.pow(e / 6.29, 3) : 0

  const hp = method === 'trap' ? hpTrap : hpEt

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

        <div className="flex gap-2 mb-6">
          <button onClick={() => setMethod('trap')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${method === 'trap' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'}`}>
            Trap Speed Method
          </button>
          <button onClick={() => setMethod('et')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${method === 'et' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'}`}>
            Elapsed Time Method
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Vehicle Weight (lbs)</label>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          {method === 'trap' ? (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Quarter-Mile Trap Speed (mph)</label>
              <input type="number" value={trapSpeed} onChange={(e) => setTrapSpeed(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          ) : (
            <div>
              <label className="block text-sm text-[#888888] mb-2">Quarter-Mile ET (seconds)</label>
              <input type="number" value={et} onChange={(e) => setEt(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            </div>
          )}
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
          <p className="text-xs text-[#888888]">Estimated Horsepower</p>
          <p className="text-2xl font-light text-[#4f46e5]">{hp.toFixed(1)} hp</p>
        </div>
      </div>
    </div>
  )
}
