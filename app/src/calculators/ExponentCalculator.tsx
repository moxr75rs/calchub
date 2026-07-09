import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function ExponentCalculator({ calculator }: Props) {
  const [base, setBase] = useState('')
  const [exp, setExp] = useState('')

  const B = parseFloat(base)
  const E = parseFloat(exp)
  const valid = !isNaN(B) && !isNaN(E)
  const result = valid ? Math.pow(B, E) : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Base" value={base} onChange={setBase} placeholder="2" />
        <CalcField label="Exponent" value={exp} onChange={setExp} placeholder="10" />
      </CalcGrid>
      {result !== null && !isNaN(result) && (
        <CalcResults cols={1}>
          <CalcResultCard
            label={`${fmt(B, 0)}^${fmt(E, 0)}`}
            value={Math.abs(result) > 1e15 || (Math.abs(result) < 1e-6 && result !== 0) ? result.toExponential(6) : fmt(result, 6).replace(/\.?0+$/, '')}
            color="#7c3aed"
          />
        </CalcResults>
      )}
      {result !== null && isNaN(result) && <p className="text-sm text-red-400">Result is undefined for these inputs (e.g. negative base with fractional exponent).</p>}
    </CalcShell>
  )
}
