import { useState } from 'react'
import { Home } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function MortgageCalculator({ calculator }: Props) {
  const [homePrice, setHomePrice] = useState('')
  const [downPayment, setDownPayment] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('30')
  const [propertyTax, setPropertyTax] = useState('')
  const [insurance, setInsurance] = useState('')

  const calculate = () => {
    const price = parseFloat(homePrice)
    const down = parseFloat(downPayment) || 0
    const r = parseFloat(rate) / 100 / 12
    const n = parseFloat(years) * 12
    const tax = parseFloat(propertyTax) || 0
    const ins = parseFloat(insurance) || 0

    if (!price || !r || !n) return null

    const loan = price - down
    const monthlyPI = loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1)
    const monthlyTax = tax / 12
    const monthlyIns = ins / 12
    const total = monthlyPI + monthlyTax + monthlyIns

    return { loan, monthlyPI, monthlyTax, monthlyIns, total, price, down }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Home className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.formula}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Home Price ($)</label>
            <input type="number" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} placeholder="400000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Down Payment ($)</label>
            <input type="number" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} placeholder="80000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Interest Rate (%)</label>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="7.2" step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Loan Term</label>
            <select value={years} onChange={(e) => setYears(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="15">15 years</option>
              <option value="20">20 years</option>
              <option value="30">30 years</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Property Tax/Year ($)</label>
            <input type="number" value={propertyTax} onChange={(e) => setPropertyTax(e.target.value)} placeholder="4800"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Home Insurance/Year ($)</label>
            <input type="number" value={insurance} onChange={(e) => setInsurance(e.target.value)} placeholder="1200"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
              <p className="text-sm text-[#888888] mb-2">Monthly Payment</p>
              <p className="text-4xl font-light text-[#4f46e5]">${result.total.toFixed(2)}</p>
              {result.down > 0 && (
                <p className="text-xs text-[#888888] mt-2">
                  Down payment: ${result.down.toLocaleString()} ({((result.down / result.price) * 100).toFixed(1)}%)
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-3 text-center">
                <p className="text-xs text-[#888888]">Principal & Interest</p>
                <p className="text-lg font-light text-[#f0f0f0]">${result.monthlyPI.toFixed(0)}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-3 text-center">
                <p className="text-xs text-[#888888]">Property Tax</p>
                <p className="text-lg font-light text-[#f0f0f0]">${result.monthlyTax.toFixed(0)}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-3 text-center">
                <p className="text-xs text-[#888888]">Insurance</p>
                <p className="text-lg font-light text-[#f0f0f0]">${result.monthlyIns.toFixed(0)}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-3 text-center">
                <p className="text-xs text-[#888888]">Loan Amount</p>
                <p className="text-lg font-light text-[#f0f0f0]">${result.loan.toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
