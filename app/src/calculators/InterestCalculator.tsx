import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function InterestCalculator({ calculator }: Props) {
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')
  const [mode, setMode] = useState('compound')

  const calc = () => {
    const P = parseFloat(principal), r = parseFloat(rate) / 100, t = parseFloat(years)
    if (!P || !r || !t) return null
    if (mode === 'simple') {
      const interest = P * r * t
      return { interest, total: P + interest }
    }
    const total = P * Math.pow(1 + r, t)
    return { interest: total - P, total }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Principal" value={principal} onChange={setPrincipal} placeholder="10000" suffix="$" />
        <CalcField label="Annual Rate" value={rate} onChange={setRate} placeholder="5" suffix="%" step="0.01" />
        <CalcField label="Time" value={years} onChange={setYears} placeholder="5" suffix="years" />
        <CalcField label="Interest Type" value={mode} onChange={setMode} options={[{ value: 'compound', label: 'Compound' }, { value: 'simple', label: 'Simple' }]} />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Interest Earned" value={fmtMoney(res.interest)} color="#7c3aed" />
          <CalcResultCard label="Total Amount" value={fmtMoney(res.total)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
