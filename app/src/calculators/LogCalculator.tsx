import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function LogCalculator({ calculator }: Props) {
  const [value, setValue] = useState('')
  const [base, setBase] = useState('10')

  const V = parseFloat(value)
  const B = parseFloat(base)
  const valid = !isNaN(V) && V > 0 && !isNaN(B) && B > 0 && B !== 1
  const result = valid ? Math.log(V) / Math.log(B) : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Value (x)" value={value} onChange={setValue} placeholder="1000" />
        <CalcField label="Base (b)" value={base} onChange={setBase} placeholder="10" />
      </CalcGrid>
      {value && (isNaN(V) || V <= 0) && <p className="text-sm text-red-400 mb-4">Value must be a positive number.</p>}
      {result !== null && (
        <CalcResults cols={3}>
          <CalcResultCard label={`log_${fmt(B, 0)}(${fmt(V, 4)})`} value={fmt(result, 6)} color="#7c3aed" />
          <CalcResultCard label="Natural Log (ln)" value={fmt(Math.log(V), 6)} />
          <CalcResultCard label="Common Log (log₁₀)" value={fmt(Math.log10(V), 6)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
