import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function PercentErrorCalculator({ calculator }: Props) {
  const [experimental, setExperimental] = useState('')
  const [theoretical, setTheoretical] = useState('')

  const E = parseFloat(experimental)
  const T = parseFloat(theoretical)
  const res = !isNaN(E) && !isNaN(T) && T !== 0
    ? { pctError: (Math.abs(E - T) / Math.abs(T)) * 100, signedError: ((E - T) / Math.abs(T)) * 100, diff: E - T }
    : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Experimental (measured) value" value={experimental} onChange={setExperimental} placeholder="9.8" />
        <CalcField label="Theoretical (accepted) value" value={theoretical} onChange={setTheoretical} placeholder="10" />
      </CalcGrid>
      {res && (
        <CalcResults cols={3}>
          <CalcResultCard label="Percent Error" value={`${fmt(res.pctError)}%`} color="#7c3aed" />
          <CalcResultCard label="Signed Error" value={`${fmt(res.signedError)}%`} />
          <CalcResultCard label="Absolute Difference" value={fmt(Math.abs(res.diff))} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
