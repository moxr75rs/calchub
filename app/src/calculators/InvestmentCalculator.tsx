import { useState } from 'react'
import { TrendingUp } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function InvestmentCalculator({ calculator }: Props) {
  const [initial, setInitial] = useState('')
  const [monthly, setMonthly] = useState('')
  const [years, setYears] = useState('')
  const [rate, setRate] = useState('')

  const calculate = () => {
    const P = parseFloat(initial) || 0
    const PMT = parseFloat(monthly) || 0
    const t = parseFloat(years)
    const r = parseFloat(rate) / 100
    if (!t || !r) return null

    const fvInitial = P * Math.pow(1 + r, t)
    const fvContributions = PMT * 12 * ((Math.pow(1 + r, t) - 1) / r)
    const total = fvInitial + fvContributions
    const invested = P + PMT * 12 * t

    // Year by year
    const yearly: { year: number; value: number; invested: number }[] = []
    for (let y = 0; y <= t; y++) {
      const v = P * Math.pow(1 + r, y) + PMT * 12 * ((Math.pow(1 + r, y) - 1) / r)
      const inv = P + PMT * 12 * y
      yearly.push({ year: y, value: v, invested: inv })
    }

    return { total, invested, gains: total - invested, yearly }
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Initial Investment ($)</label>
            <input type="number" value={initial} onChange={(e) => setInitial(e.target.value)} placeholder="10000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Monthly Contribution ($)</label>
            <input type="number" value={monthly} onChange={(e) => setMonthly(e.target.value)} placeholder="500"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Time (Years)</label>
            <input type="number" value={years} onChange={(e) => setYears(e.target.value)} placeholder="20"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Annual Return (%)</label>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="8" step="0.1"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Future Value</p>
                <p className="text-xl font-light text-[#4f46e5]">${result.total.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Total Invested</p>
                <p className="text-xl font-light text-[#f0f0f0]">${result.invested.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Total Gains</p>
                <p className="text-xl font-light text-emerald-400">${result.gains.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Growth Projection</h3>
              <div className="space-y-1.5">
                {result.yearly.filter((_, i) => i % 5 === 0 || i === result.yearly.length - 1).map((row) => (
                  <div key={row.year} className="flex items-center gap-3">
                    <span className="text-xs text-[#888888] w-12">Year {row.year}</span>
                    <div className="flex-1 h-6 bg-[#1a1a1a] rounded-full overflow-hidden relative">
                      <div
                        className="h-full bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] rounded-full transition-all"
                        style={{ width: `${(row.value / result.total) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-[#f0f0f0] w-24 text-right">${row.value.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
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
