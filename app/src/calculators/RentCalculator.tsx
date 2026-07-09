import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function RentCalculator({ calculator }: Props) {
  const [income, setIncome] = useState('')

  const calc = () => {
    const I = parseFloat(income)
    if (!I) return null
    return { comfortable: I * 0.28, max: I * 0.35 }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={1}>
        <CalcField label="Gross Monthly Income" value={income} onChange={setIncome} placeholder="5000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Recommended Max Rent (28%)" value={fmtMoney(res.comfortable)} />
          <CalcResultCard label="Upper Limit (35%)" value={fmtMoney(res.max)} color="#f59e0b" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
