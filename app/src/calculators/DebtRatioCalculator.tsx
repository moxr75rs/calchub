import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function DebtRatioCalculator({ calculator }: Props) {
  const [debt, setDebt] = useState('')
  const [income, setIncome] = useState('')

  const calc = () => {
    const D = parseFloat(debt), I = parseFloat(income)
    if (!D || !I) return null
    const ratio = (D / I) * 100
    let status = 'Healthy'
    if (ratio > 43) status = 'High Risk'
    else if (ratio > 36) status = 'Manageable'
    return { ratio, status }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Total Monthly Debt Payments" value={debt} onChange={setDebt} placeholder="1500" suffix="$" />
        <CalcField label="Gross Monthly Income" value={income} onChange={setIncome} placeholder="5000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Debt-to-Income Ratio" value={`${fmt(res.ratio)}%`} />
          <CalcResultCard label="Status" value={res.status} color={res.status === 'High Risk' ? '#ef4444' : res.status === 'Manageable' ? '#f59e0b' : '#10b981'} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
