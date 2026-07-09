import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function SimpleInterestCalculator({ calculator }: Props) {
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const P = parseFloat(principal), r = parseFloat(rate) / 100, t = parseFloat(years)
    if (!P || !r || !t) return null
    const interest = P * r * t
    return { interest, total: P + interest }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Principal" value={principal} onChange={setPrincipal} placeholder="5000" suffix="$" />
        <CalcField label="Annual Rate" value={rate} onChange={setRate} placeholder="4" suffix="%" step="0.01" />
        <CalcField label="Time" value={years} onChange={setYears} placeholder="3" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Interest" value={fmtMoney(res.interest)} color="#7c3aed" />
          <CalcResultCard label="Total Amount" value={fmtMoney(res.total)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
