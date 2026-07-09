import { useState } from 'react'
import { PiggyBank } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function RetirementCalculator({ calculator }: Props) {
  const [currentAge, setCurrentAge] = useState('')
  const [retireAge, setRetireAge] = useState('')
  const [currentSavings, setCurrentSavings] = useState('')
  const [monthlySave, setMonthlySave] = useState('')
  const [annualReturn, setAnnualReturn] = useState('')

  const calculate = () => {
    const cAge = parseFloat(currentAge)
    const rAge = parseFloat(retireAge)
    const savings = parseFloat(currentSavings) || 0
    const monthly = parseFloat(monthlySave) || 0
    const rate = parseFloat(annualReturn) / 100 || 0

    if (!cAge || !rAge || !rate) return null

    const years = rAge - cAge
    if (years <= 0) return null

    const fvSavings = savings * Math.pow(1 + rate, years)
    const fvContributions = monthly * 12 * ((Math.pow(1 + rate, years) - 1) / rate)
    const total = fvSavings + fvContributions

    const totalContributed = savings + monthly * 12 * years
    const interestEarned = total - totalContributed

    // Safe withdrawal (4% rule)
    const annualIncome = total * 0.04

    return { years, total, totalContributed, interestEarned, annualIncome }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <PiggyBank className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.formula}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Current Age</label>
            <input type="number" value={currentAge} onChange={(e) => setCurrentAge(e.target.value)} placeholder="30"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Retirement Age</label>
            <input type="number" value={retireAge} onChange={(e) => setRetireAge(e.target.value)} placeholder="65"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Current Savings ($)</label>
            <input type="number" value={currentSavings} onChange={(e) => setCurrentSavings(e.target.value)} placeholder="50000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Monthly Contribution ($)</label>
            <input type="number" value={monthlySave} onChange={(e) => setMonthlySave(e.target.value)} placeholder="500"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-[#888888] mb-2">Expected Annual Return (%)</label>
            <input type="number" value={annualReturn} onChange={(e) => setAnnualReturn(e.target.value)} placeholder="7" step="0.1"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
              <p className="text-sm text-[#888888] mb-2">Projected Retirement Savings</p>
              <p className="text-4xl font-light text-[#4f46e5]">${result.total.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              <p className="text-xs text-[#888888] mt-2">After {result.years} years of saving</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Total Contributed</p>
                <p className="text-lg font-light text-[#f0f0f0]">${result.totalContributed.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Interest Earned</p>
                <p className="text-lg font-light text-emerald-400">${result.interestEarned.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Est. Annual Income (4%)</p>
                <p className="text-lg font-light text-[#7c3aed]">${result.annualIncome.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
