import { useState } from 'react'
import { DollarSign } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function SalaryCalculator({ calculator }: Props) {
  const [hourly, setHourly] = useState('')
  const [hoursPerWeek, setHoursPerWeek] = useState('40')
  const [weeksPerYear, setWeeksPerYear] = useState('52')

  const calculate = () => {
    const h = parseFloat(hourly)
    const hw = parseFloat(hoursPerWeek) || 40
    const wy = parseFloat(weeksPerYear) || 52
    if (!h) return null

    const weekly = h * hw
    const monthly = (weekly * wy) / 12
    const annual = weekly * wy
    const biweekly = weekly * 2
    const daily = h * 8

    return { hourly: h, daily, weekly, biweekly, monthly, annual }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <DollarSign className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.formula}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Hourly Rate ($)</label>
            <input type="number" value={hourly} onChange={(e) => setHourly(e.target.value)} placeholder="25"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Hours/Week</label>
            <input type="number" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} placeholder="40"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Weeks/Year</label>
            <input type="number" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} placeholder="52"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Hourly', value: `$${result.hourly.toFixed(2)}` },
              { label: 'Daily (8hr)', value: `$${result.daily.toFixed(2)}` },
              { label: 'Weekly', value: `$${result.weekly.toFixed(2)}` },
              { label: 'Biweekly', value: `$${result.biweekly.toFixed(2)}` },
              { label: 'Monthly', value: `$${result.monthly.toFixed(2)}` },
              { label: 'Annual', value: `$${result.annual.toLocaleString('en-US', { maximumFractionDigits: 0 })}` },
            ].map((item, i) => (
              <div key={i} className="bg-[#1a1a1a] border border-[#222] rounded-xl p-3 text-center">
                <p className="text-[10px] text-[#888888] uppercase tracking-wider">{item.label}</p>
                <p className={`text-base font-medium ${i === 5 ? 'text-[#4f46e5]' : 'text-[#f0f0f0]'}`}>{item.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
