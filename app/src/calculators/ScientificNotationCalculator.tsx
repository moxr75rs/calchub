import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function ScientificNotationCalculator({ calculator }: Props) {
  const [mode, setMode] = useState('toScientific')
  const [decimal, setDecimal] = useState('')
  const [coefficient, setCoefficient] = useState('')
  const [exponent, setExponent] = useState('')

  const calc = () => {
    if (mode === 'toScientific') {
      const D = parseFloat(decimal)
      if (isNaN(D) || D === 0) return null
      return { label: 'Scientific Notation', value: D.toExponential(6).replace(/e\+?(-?)(\d+)/, ' × 10^$1$2') }
    }
    const C = parseFloat(coefficient)
    const E = parseFloat(exponent)
    if (isNaN(C) || isNaN(E)) return null
    const result = C * Math.pow(10, E)
    return { label: 'Standard Decimal Notation', value: Math.abs(result) > 1e15 || (Math.abs(result) < 1e-9 && result !== 0) ? result.toExponential(6) : result.toString() }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="flex gap-2 mb-6">
        {[{ v: 'toScientific', l: 'Decimal → Scientific' }, { v: 'toDecimal', l: 'Scientific → Decimal' }].map((m) => (
          <button key={m.v} onClick={() => setMode(m.v)}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${mode === m.v ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'}`}>
            {m.l}
          </button>
        ))}
      </div>
      {mode === 'toScientific' ? (
        <div className="max-w-xs mb-6">
          <CalcField label="Decimal Number" value={decimal} onChange={setDecimal} placeholder="123400000" />
        </div>
      ) : (
        <CalcGrid cols={2}>
          <CalcField label="Coefficient" value={coefficient} onChange={setCoefficient} placeholder="1.234" />
          <CalcField label="Exponent (power of 10)" value={exponent} onChange={setExponent} placeholder="8" />
        </CalcGrid>
      )}
      {res && (
        <CalcResults cols={1}>
          <CalcResultCard label={res.label} value={res.value} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
