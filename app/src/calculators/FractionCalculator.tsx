import { useState } from 'react'
import { Divide } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b)
}

function simplifyFraction(num: number, den: number): { num: number; den: number } {
  if (den === 0) return { num: 0, den: 1 }
  const g = gcd(Math.abs(num), Math.abs(den))
  return { num: num / g, den: den / g }
}

export default function FractionCalculator({ calculator }: Props) {
  const [num1, setNum1] = useState('')
  const [den1, setDen1] = useState('')
  const [num2, setNum2] = useState('')
  const [den2, setDen2] = useState('')
  const [op, setOp] = useState<'add' | 'subtract' | 'multiply' | 'divide'>('add')

  const calculate = () => {
    const n1 = parseFloat(num1) || 0
    const d1 = parseFloat(den1) || 1
    const n2 = parseFloat(num2) || 0
    const d2 = parseFloat(den2) || 1

    let num = 0, den = 1
    switch (op) {
      case 'add':
        num = n1 * d2 + n2 * d1
        den = d1 * d2
        break
      case 'subtract':
        num = n1 * d2 - n2 * d1
        den = d1 * d2
        break
      case 'multiply':
        num = n1 * n2
        den = d1 * d2
        break
      case 'divide':
        num = n1 * d2
        den = d1 * n2
        break
    }

    const simplified = simplifyFraction(num, den)
    const decimal = simplified.den !== 0 ? simplified.num / simplified.den : 0
    return { ...simplified, decimal }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Divide className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { key: 'add' as const, label: '+' },
            { key: 'subtract' as const, label: '-' },
            { key: 'multiply' as const, label: '×' },
            { key: 'divide' as const, label: '÷' },
          ].map((o) => (
            <button key={o.key} onClick={() => setOp(o.key)}
              className={`w-12 h-10 text-lg font-medium rounded-lg transition-colors ${
                op === o.key ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
              }`}>
              {o.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-6">
          {/* Fraction 1 */}
          <div className="flex flex-col items-center gap-2">
            <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} placeholder="1"
              className="w-20 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-center text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            <div className="w-20 h-px bg-[#444]" />
            <input type="number" value={den1} onChange={(e) => setDen1(e.target.value)} placeholder="2"
              className="w-20 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-center text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>

          <span className="text-2xl text-[#4f46e5] font-light">
            {op === 'add' ? '+' : op === 'subtract' ? '-' : op === 'multiply' ? '×' : '÷'}
          </span>

          {/* Fraction 2 */}
          <div className="flex flex-col items-center gap-2">
            <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} placeholder="1"
              className="w-20 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-center text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
            <div className="w-20 h-px bg-[#444]" />
            <input type="number" value={den2} onChange={(e) => setDen2(e.target.value)} placeholder="3"
              className="w-20 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-center text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>

          <span className="text-2xl text-[#444]">=</span>

          {/* Result */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 px-3 py-2 bg-[#4f46e5]/10 border border-[#4f46e5]/20 rounded-lg text-center text-[#4f46e5] font-medium">
              {result?.num || 0}
            </div>
            <div className="w-20 h-px bg-[#4f46e5]/30" />
            <div className="w-20 px-3 py-2 bg-[#4f46e5]/10 border border-[#4f46e5]/20 rounded-lg text-center text-[#4f46e5] font-medium">
              {result?.den || 1}
            </div>
          </div>
        </div>

        {result && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Decimal</p>
            <p className="text-2xl font-light text-[#f0f0f0] mono">{result.decimal.toFixed(6).replace(/\.?0+$/, '')}</p>
          </div>
        )}
      </div>
    </div>
  )
}
