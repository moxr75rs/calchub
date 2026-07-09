import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function InterestRateCalculator({ calculator }: Props) {
  const [principal, setPrincipal] = useState('')
  const [future, setFuture] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const P = parseFloat(principal), A = parseFloat(future), t = parseFloat(years)
    if (!P || !A || !t) return null
    const rate = (Math.pow(A / P, 1 / t) - 1) * 100
    return { rate }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Initial Amount" value={principal} onChange={setPrincipal} placeholder="10000" suffix="$" />
        <CalcField label="Final Amount" value={future} onChange={setFuture} placeholder="15000" suffix="$" />
        <CalcField label="Time Period" value={years} onChange={setYears} placeholder="5" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Required Interest Rate" value={`${fmt(res.rate)}%`} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
