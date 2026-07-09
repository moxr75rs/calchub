import { useState } from 'react'
import { CircleGauge } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const parseTire = (w: string, ar: string, rim: string) => {
  const width = parseFloat(w)
  const aspect = parseFloat(ar)
  const rimIn = parseFloat(rim)
  if (!width || !aspect || !rimIn) return null
  const sidewallMm = width * (aspect / 100)
  const sidewallIn = sidewallMm / 25.4
  const diameterIn = rimIn + 2 * sidewallIn
  const circumferenceIn = diameterIn * Math.PI
  const revsPerMile = 63360 / circumferenceIn
  return { sidewallIn, diameterIn, circumferenceIn, revsPerMile }
}

export default function TireSizeCalculator({ calculator }: Props) {
  const [w1, setW1] = useState('225')
  const [ar1, setAr1] = useState('45')
  const [rim1, setRim1] = useState('17')
  const [w2, setW2] = useState('235')
  const [ar2, setAr2] = useState('40')
  const [rim2, setRim2] = useState('18')

  const t1 = parseTire(w1, ar1, rim1)
  const t2 = parseTire(w2, ar2, rim2)
  const diffPct = t1 && t2 ? ((t2.diameterIn - t1.diameterIn) / t1.diameterIn) * 100 : null

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <CircleGauge className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Original Tire</h3>
            <div className="grid grid-cols-3 gap-2">
              <input type="number" value={w1} onChange={(e) => setW1(e.target.value)} placeholder="Width"
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={ar1} onChange={(e) => setAr1(e.target.value)} placeholder="Aspect"
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={rim1} onChange={(e) => setRim1(e.target.value)} placeholder="Rim"
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">New Tire</h3>
            <div className="grid grid-cols-3 gap-2">
              <input type="number" value={w2} onChange={(e) => setW2(e.target.value)} placeholder="Width"
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={ar2} onChange={(e) => setAr2(e.target.value)} placeholder="Aspect"
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={rim2} onChange={(e) => setRim2(e.target.value)} placeholder="Rim"
                className="px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
            </div>
          </div>
        </div>

        {t1 && t2 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Original Diameter</p>
              <p className="text-lg font-light text-[#f0f0f0]">{t1.diameterIn.toFixed(2)} in</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">New Diameter</p>
              <p className="text-lg font-light text-[#f0f0f0]">{t2.diameterIn.toFixed(2)} in</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Diameter Difference</p>
              <p className={`text-lg font-light ${Math.abs(diffPct || 0) > 3 ? 'text-red-400' : 'text-[#22c55e]'}`}>
                {diffPct !== null ? `${diffPct > 0 ? '+' : ''}${diffPct.toFixed(2)}%` : '—'}
              </p>
            </div>
          </div>
        )}
        <p className="text-xs text-[#666] mt-4">A difference greater than ±3% can affect speedometer accuracy.</p>
      </div>
    </div>
  )
}
