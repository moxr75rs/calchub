import { useState } from 'react'
import { Hash } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const VALUES: [number, string][] = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
]

const toRoman = (num: number) => {
  if (num <= 0 || num > 3999) return ''
  let result = ''
  let n = num
  for (const [value, symbol] of VALUES) {
    while (n >= value) {
      result += symbol
      n -= value
    }
  }
  return result
}

const ROMAN_MAP: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }
const fromRoman = (str: string) => {
  const s = str.toUpperCase().trim()
  if (!s || !/^[IVXLCDM]+$/.test(s)) return null
  let total = 0
  for (let i = 0; i < s.length; i++) {
    const cur = ROMAN_MAP[s[i]]
    const next = ROMAN_MAP[s[i + 1]]
    if (next && cur < next) total -= cur
    else total += cur
  }
  return total
}

export default function RomanNumeralConverter({ calculator }: Props) {
  const [number, setNumber] = useState('2026')
  const [roman, setRoman] = useState('MMXXVI')

  const handleNumberChange = (v: string) => {
    setNumber(v)
    const n = parseInt(v)
    if (!isNaN(n)) setRoman(toRoman(n))
  }
  const handleRomanChange = (v: string) => {
    setRoman(v)
    const n = fromRoman(v)
    if (n !== null) setNumber(String(n))
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Hash className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Arabic Number (1–3999)</label>
            <input type="number" value={number} onChange={(e) => handleNumberChange(e.target.value)} min="1" max="3999"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Roman Numeral</label>
            <input value={roman} onChange={(e) => handleRomanChange(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] mono focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center mt-6">
          <p className="text-xs text-[#888888]">Result</p>
          <p className="text-3xl font-light text-[#4f46e5] mono">{roman || '—'}</p>
        </div>
      </div>
    </div>
  )
}
