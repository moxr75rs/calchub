import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'
import { zTable } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function ConfidenceIntervalCalculator({ calculator }: Props) {
  const [meanVal, setMeanVal] = useState('')
  const [sd, setSd] = useState('')
  const [n, setN] = useState('')
  const [confidence, setConfidence] = useState('95')

  const M = parseFloat(meanVal), SD = parseFloat(sd), N = parseFloat(n)
  const valid = !isNaN(M) && !isNaN(SD) && SD > 0 && !isNaN(N) && N > 0

  const calc = () => {
    if (!valid) return null
    const z = zTable[confidence] || 1.96
    const marginError = z * (SD / Math.sqrt(N))
    return { marginError, lower: M - marginError, upper: M + marginError }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Sample Mean" value={meanVal} onChange={setMeanVal} placeholder="50" />
        <CalcField label="Standard Deviation" value={sd} onChange={setSd} placeholder="10" />
        <CalcField label="Sample Size (n)" value={n} onChange={setN} placeholder="30" />
        <CalcField label="Confidence Level" value={confidence} onChange={setConfidence} options={[
          { value: '90', label: '90%' },
          { value: '95', label: '95%' },
          { value: '98', label: '98%' },
          { value: '99', label: '99%' },
        ]} />
      </CalcGrid>
      {res && (
        <CalcResults cols={3}>
          <CalcResultCard label="Margin of Error" value={`± ${fmt(res.marginError, 4)}`} />
          <CalcResultCard label="Lower Bound" value={fmt(res.lower, 4)} color="#7c3aed" />
          <CalcResultCard label="Upper Bound" value={fmt(res.upper, 4)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
