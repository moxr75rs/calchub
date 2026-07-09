import { useState } from 'react'
import { Car } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function AutoLoanCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [downPayment, setDownPayment] = useState('')
  const [tradeIn, setTradeIn] = useState('')
  const [rate, setRate] = useState('')
  const [months, setMonths] = useState('60')
  const [salesTax, setSalesTax] = useState('')

  const calculate = () => {
    const p = parseFloat(price) || 0
    const down = parseFloat(downPayment) || 0
    const trade = parseFloat(tradeIn) || 0
    const r = parseFloat(rate) || 0
    const n = parseInt(months) || 0
    const tax = parseFloat(salesTax) || 0

    if (!p || !r || !n) return null

    const taxAmount = (p - trade) * (tax / 100)
    const loan = p - down - trade + taxAmount
    const monthlyR = r / 100 / 12
    const payment = loan * monthlyR * Math.pow(1 + monthlyR, n) / (Math.pow(1 + monthlyR, n) - 1)
    const total = payment * n
    const interest = total - loan

    return { loan, payment, total, interest, taxAmount, monthlyR }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Car className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Vehicle Price ($)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="35000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Down Payment ($)</label>
            <input type="number" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} placeholder="5000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Trade-In Value ($)</label>
            <input type="number" value={tradeIn} onChange={(e) => setTradeIn(e.target.value)} placeholder="10000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Interest Rate (%)</label>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="5.5" step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Loan Term</label>
            <select value={months} onChange={(e) => setMonths(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="36">36 months</option>
              <option value="48">48 months</option>
              <option value="60">60 months</option>
              <option value="72">72 months</option>
              <option value="84">84 months</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Sales Tax (%)</label>
            <input type="number" value={salesTax} onChange={(e) => setSalesTax(e.target.value)} placeholder="6.25" step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Monthly Payment</p>
              <p className="text-xl font-light text-[#4f46e5]">${result.payment.toFixed(2)}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Total Cost</p>
              <p className="text-xl font-light text-[#f0f0f0]">${result.total.toFixed(2)}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Total Interest</p>
              <p className="text-xl font-light text-[#7c3aed]">${result.interest.toFixed(2)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
