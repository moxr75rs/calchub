import { useState } from 'react'
import { Calculator } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function LoanCalculator({ calculator }: Props) {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calculate = () => {
    const P = parseFloat(amount)
    const r = parseFloat(rate) / 100 / 12
    const n = parseFloat(years) * 12
    if (!P || !r || !n) return null

    const monthly = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1)
    const total = monthly * n
    const interest = total - P

    // Amortization schedule (first 12 months)
    const schedule: { month: number; payment: number; principal: number; interest: number; balance: number }[] = []
    let balance = P
    for (let i = 1; i <= Math.min(n, 360); i++) {
      const intPayment = balance * r
      const prinPayment = monthly - intPayment
      balance -= prinPayment
      if (i <= 12) {
        schedule.push({ month: i, payment: monthly, principal: prinPayment, interest: intPayment, balance: Math.max(0, balance) })
      }
    }

    return { monthly, total, interest, schedule }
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Loan Amount ($)</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="25000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Interest Rate (%)</label>
            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="6.5" step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Loan Term (Years)</label>
            <input type="number" value={years} onChange={(e) => setYears(e.target.value)} placeholder="5"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Monthly Payment</p>
                <p className="text-xl font-light text-[#4f46e5]">${result.monthly.toFixed(2)}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Total Payment</p>
                <p className="text-xl font-light text-[#f0f0f0]">${result.total.toFixed(2)}</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Total Interest</p>
                <p className="text-xl font-light text-[#7c3aed]">${result.interest.toFixed(2)}</p>
              </div>
            </div>

            {/* Amortization Schedule */}
            <div className="mt-6">
              <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">First Year Schedule</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#1a1a1a]">
                      <th className="text-left py-2 text-[#888888] font-medium">Month</th>
                      <th className="text-right py-2 text-[#888888] font-medium">Payment</th>
                      <th className="text-right py-2 text-[#888888] font-medium">Principal</th>
                      <th className="text-right py-2 text-[#888888] font-medium">Interest</th>
                      <th className="text-right py-2 text-[#888888] font-medium">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.schedule.map((row) => (
                      <tr key={row.month} className="border-b border-[#1a1a1a]/50">
                        <td className="py-2 text-[#f0f0f0]">{row.month}</td>
                        <td className="py-2 text-right text-[#f0f0f0]">${row.payment.toFixed(2)}</td>
                        <td className="py-2 text-right text-emerald-400">${row.principal.toFixed(2)}</td>
                        <td className="py-2 text-right text-[#7c3aed]">${row.interest.toFixed(2)}</td>
                        <td className="py-2 text-right text-[#888888]">${row.balance.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
