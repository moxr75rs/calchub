import { useState } from 'react'
import { Calculator, Calendar } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props {
  calculator: CalculatorType
}

export default function AgeCalculator({ calculator }: Props) {
  const [birthDate, setBirthDate] = useState('')

  const calculateAge = () => {
    if (!birthDate) return null
    const birth = new Date(birthDate)
    const now = new Date()

    let years = now.getFullYear() - birth.getFullYear()
    let months = now.getMonth() - birth.getMonth()
    let days = now.getDate() - birth.getDate()

    if (days < 0) {
      months--
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate()
    }
    if (months < 0) {
      years--
      months += 12
    }

    const totalDays = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24))

    return { years, months, days, totalDays }
  }

  const age = calculateAge()
  const nextBirthday = birthDate ? (() => {
    const birth = new Date(birthDate)
    const now = new Date()
    const next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate())
    if (next < now) next.setFullYear(next.getFullYear() + 1)
    const daysUntil = Math.ceil((next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return { date: next.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }), daysUntil }
  })() : null

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Calculator className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm text-[#888888] mb-2">Date of Birth</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {age && (
          <div className="space-y-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
              <p className="text-sm text-[#888888] mb-3">Your Age</p>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-3xl font-light text-[#f0f0f0]">{age.years}</p>
                  <p className="text-xs text-[#888888]">Years</p>
                </div>
                <div>
                  <p className="text-3xl font-light text-[#f0f0f0]">{age.months}</p>
                  <p className="text-xs text-[#888888]">Months</p>
                </div>
                <div>
                  <p className="text-3xl font-light text-[#f0f0f0]">{age.days}</p>
                  <p className="text-xs text-[#888888]">Days</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Total Days Lived</p>
                <p className="text-2xl font-light text-[#4f46e5]">{age.totalDays.toLocaleString()}</p>
              </div>
              {nextBirthday && (
                <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                  <p className="text-xs text-[#888888]">Next Birthday ({nextBirthday.date})</p>
                  <p className="text-2xl font-light text-[#7c3aed]">{nextBirthday.daysUntil} days</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
