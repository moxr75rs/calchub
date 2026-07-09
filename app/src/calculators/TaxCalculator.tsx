import { useState } from 'react'
import { Receipt } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

// 2024 US Federal Tax Brackets (Single)
const brackets = [
  { limit: 11600, rate: 0.10 },
  { limit: 47150, rate: 0.12 },
  { limit: 100525, rate: 0.22 },
  { limit: 191950, rate: 0.24 },
  { limit: 243725, rate: 0.32 },
  { limit: 609350, rate: 0.35 },
  { limit: Infinity, rate: 0.37 },
]

export default function TaxCalculator({ calculator }: Props) {
  const [income, setIncome] = useState('')
  const [filingStatus, setFilingStatus] = useState<'single' | 'married'>('single')

  const calculateTax = () => {
    const inc = parseFloat(income)
    if (!inc) return null

    const stdDeduction = filingStatus === 'single' ? 14600 : 29200
    const taxable = Math.max(0, inc - stdDeduction)

    let remaining = taxable
    let totalTax = 0
    let prevLimit = 0
    const breakdown: { bracket: string; rate: string; taxable: number; tax: number }[] = []

    for (const b of brackets) {
      if (remaining <= 0) break
      const bracketTaxable = Math.min(remaining, b.limit - prevLimit)
      const bracketTax = bracketTaxable * b.rate
      totalTax += bracketTax
      remaining -= bracketTaxable
      breakdown.push({
        bracket: `$${prevLimit.toLocaleString()} - ${b.limit === Infinity ? '∞' : '$' + b.limit.toLocaleString()}`,
        rate: (b.rate * 100).toFixed(0) + '%',
        taxable: bracketTaxable,
        tax: bracketTax,
      })
      prevLimit = b.limit
    }

    const effectiveRate = (totalTax / inc) * 100
    const afterTax = inc - totalTax

    return { taxable, totalTax, effectiveRate, afterTax, stdDeduction, breakdown }
  }

  const result = calculateTax()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Receipt className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">2024 US Federal Tax Estimator</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Annual Income ($)</label>
            <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="75000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Filing Status</label>
            <select value={filingStatus} onChange={(e) => setFilingStatus(e.target.value as 'single' | 'married')}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="single">Single</option>
              <option value="married">Married Filing Jointly</option>
            </select>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Gross Income</p>
                <p className="text-lg font-light text-[#f0f0f0]">${parseFloat(income).toLocaleString()}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Standard Deduction</p>
                <p className="text-lg font-light text-[#888888]">${result.stdDeduction.toLocaleString()}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Taxable Income</p>
                <p className="text-lg font-light text-[#f0f0f0]">${result.taxable.toLocaleString()}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Tax Owed</p>
                <p className="text-lg font-light text-[#4f46e5]">${result.totalTax.toFixed(0)}</p>
              </div>
            </div>

            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
              <p className="text-sm text-[#888888] mb-2">Take-Home Pay</p>
              <p className="text-3xl font-light text-emerald-400">${result.afterTax.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
              <p className="text-xs text-[#888888] mt-1">Effective tax rate: {result.effectiveRate.toFixed(1)}%</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
