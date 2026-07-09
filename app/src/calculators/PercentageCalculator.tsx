import { useState } from 'react'
import { Calculator } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props {
  calculator: CalculatorType
}

export default function PercentageCalculator({ calculator }: Props) {
  const [mode, setMode] = useState<'what-is' | 'is-what' | 'change'>('what-is')
  const [a, setA] = useState('')
  const [b, setB] = useState('')

  const calculate = () => {
    const numA = parseFloat(a)
    const numB = parseFloat(b)
    if (isNaN(numA) || isNaN(numB)) return null

    switch (mode) {
      case 'what-is':
        return numB * (numA / 100)
      case 'is-what':
        return (numA / numB) * 100
      case 'change':
        return ((numB - numA) / numA) * 100
      default:
        return null
    }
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

        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { key: 'what-is', label: 'What is X% of Y?' },
            { key: 'is-what', label: 'X is what % of Y?' },
            { key: 'change', label: '% Change' },
          ].map((m) => (
            <button
              key={m.key}
              onClick={() => setMode(m.key as typeof mode)}
              className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                mode === m.key ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">
              {mode === 'what-is' ? 'Percentage (%)' : mode === 'is-what' ? 'Value (X)' : 'Original Value'}
            </label>
            <input
              type="number"
              value={a}
              onChange={(e) => setA(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">
              {mode === 'what-is' ? 'Of Value (Y)' : mode === 'is-what' ? 'Total (Y)' : 'New Value'}
            </label>
            <input
              type="number"
              value={b}
              onChange={(e) => setB(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {result !== null && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
            <p className="text-sm text-[#888888] mb-2">
              {mode === 'what-is' ? 'Result' : mode === 'is-what' ? 'Percentage' : 'Change'}
            </p>
            <p className="text-4xl font-light text-[#4f46e5]">
              {mode === 'is-what' || mode === 'change' ? result.toFixed(2) + '%' : result.toFixed(2)}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
