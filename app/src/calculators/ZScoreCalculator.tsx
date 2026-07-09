import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'
import { normalCDF } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function ZScoreCalculator({ calculator }: Props) {
  const [x, setX] = useState('')
  const [meanVal, setMeanVal] = useState('')
  const [sd, setSd] = useState('')

  const X = parseFloat(x), M = parseFloat(meanVal), SD = parseFloat(sd)
  const valid = !isNaN(X) && !isNaN(M) && !isNaN(SD) && SD > 0
  const z = valid ? (X - M) / SD : null
  const percentile = z !== null ? normalCDF(z) * 100 : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Value (x)" value={x} onChange={setX} placeholder="85" />
        <CalcField label="Mean (μ)" value={meanVal} onChange={setMeanVal} placeholder="75" />
        <CalcField label="Standard Deviation (σ)" value={sd} onChange={setSd} placeholder="10" />
      </CalcGrid>
      {z !== null && percentile !== null && (
        <CalcResults cols={2}>
          <CalcResultCard label="Z-Score" value={fmt(z, 4)} color="#7c3aed" />
          <CalcResultCard label="Percentile" value={`${fmt(percentile, 2)}%`} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
