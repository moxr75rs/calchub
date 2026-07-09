import { useState } from 'react'
import { TrendingUp } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function InflationCalculator({ calculator }: Props) {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calculate = () => {
    const a = parseFloat(amount)
    const r = parseFloat(rate) / 100
    const t = parseFloat(years)
    if (!a || !r || !t) return null

    const futureValue = a * Math.pow(1 + r, t)
    const purchasingPower = a / Math.pow(1 + r, t)
    const loss = a - purchasingPower

    const yearly = Array.from({ length: Math.min(t + 1, 51) }, (_, i) => ({
      year: i,
      value: a * Math.pow(1 + r, i),
      power: a / Math.pow(1 + r, i),
    }))

    return { futureValue, purchasingPower, loss, yearly }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <TrendingUp className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.formula}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Amount Today ($)</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="100000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Inflation Rate (%)</label>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="3" step="0.1"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Years</label>
            <input type="number" value={years} onChange={(e) => setYears(e.target.value)} placeholder="20"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Future Value</p>
                <p className="text-xl font-light text-[#4f46e5]">${result.futureValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Purchasing Power</p>
                <p className="text-xl font-light text-[#f0f0f0]">${result.purchasingPower.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Value Lost</p>
                <p className="text-xl font-light text-red-400">${result.loss.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Year by Year</h3>
              <div className="space-y-1">
                {result.yearly.filter((_, i) => i % 5 === 0 || i === result.yearly.length - 1).map((row) => (
                  <div key={row.year} className="flex items-center justify-between py-1.5 border-b border-[#1a1a1a]/50">
                    <span className="text-xs text-[#888888] w-16">Year {row.year}</span>
                    <div className="flex-1 mx-4 flex items-center gap-2">
                      <div className="h-2 bg-[#4f46e5] rounded-full" style={{ width: `${(row.value / result.yearly[result.yearly.length - 1].value) * 100}%` }} />
                    </div>
                    <span className="text-xs text-[#f0f0f0] w-20 text-right">${row.value.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
