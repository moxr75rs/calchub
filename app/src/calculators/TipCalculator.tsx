import { useState } from 'react'
import { Utensils } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function TipCalculator({ calculator }: Props) {
  const [bill, setBill] = useState('')
  const [tipPercent, setTipPercent] = useState('18')
  const [people, setPeople] = useState('1')

  const calculate = () => {
    const b = parseFloat(bill)
    const tip = parseFloat(tipPercent) / 100
    const p = parseInt(people) || 1
    if (!b) return null

    const tipAmount = b * tip
    const total = b + tipAmount
    const perPerson = total / p

    return { tipAmount, total, perPerson }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Utensils className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Bill Amount ($)</label>
            <input type="number" value={bill} onChange={(e) => setBill(e.target.value)} placeholder="85.50" step="0.01"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Tip (%)</label>
            <select value={tipPercent} onChange={(e) => setTipPercent(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="10">10% - Poor</option>
              <option value="15">15% - Good</option>
              <option value="18">18% - Great</option>
              <option value="20">20% - Excellent</option>
              <option value="25">25% - Outstanding</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">People Splitting</label>
            <input type="number" value={people} onChange={(e) => setPeople(e.target.value)} placeholder="1" min="1"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {/* Quick tip buttons */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {[10, 15, 18, 20, 25].map((pct) => (
            <button key={pct} onClick={() => setTipPercent(String(pct))}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                tipPercent === String(pct) ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
              }`}>
              {pct}%
            </button>
          ))}
        </div>

        {result && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Tip Amount</p>
              <p className="text-xl font-light text-[#4f46e5]">${result.tipAmount.toFixed(2)}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Total Bill</p>
              <p className="text-xl font-light text-[#f0f0f0]">${result.total.toFixed(2)}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Per Person</p>
              <p className="text-xl font-light text-[#7c3aed]">${result.perPerson.toFixed(2)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
