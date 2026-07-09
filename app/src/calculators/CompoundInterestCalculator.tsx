import { useState } from 'react'
import { Calculator } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props {
  calculator: CalculatorType
}

export default function CompoundInterestCalculator({ calculator }: Props) {
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')
  const [frequency, setFrequency] = useState('12')
  const [monthlyContribution, setMonthlyContribution] = useState('')

  const calculate = () => {
    const P = parseFloat(principal)
    const r = parseFloat(rate) / 100
    const t = parseFloat(years)
    const n = parseFloat(frequency)
    const PMT = parseFloat(monthlyContribution) || 0

    if (!P || !r || !t) return null

    const amount = P * Math.pow(1 + r / n, n * t) + PMT * ((Math.pow(1 + r / n, n * t) - 1) / (r / n)) * (n / 12)
    const totalPrincipal = P + PMT * 12 * t
    const interest = amount - totalPrincipal

    return { amount, totalPrincipal, interest }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Calculator className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.formula}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Principal Amount ($)</label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              placeholder="10000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Annual Interest Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="7"
              step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Time (Years)</label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="10"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Compounding Frequency</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none"
            >
              <option value="1">Annually</option>
              <option value="2">Semi-Annually</option>
              <option value="4">Quarterly</option>
              <option value="12">Monthly</option>
              <option value="365">Daily</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-[#888888] mb-2">Monthly Contribution ($) (optional)</label>
            <input
              type="number"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(e.target.value)}
              placeholder="100"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
            />
          </div>
        </div>

        {result && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Total Amount</p>
              <p className="text-xl font-light text-[#4f46e5]">${result.amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Total Principal</p>
              <p className="text-xl font-light text-[#f0f0f0]">${result.totalPrincipal.toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Interest Earned</p>
              <p className="text-xl font-light text-emerald-400">${result.interest.toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
