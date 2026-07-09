import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function PensionCalculator({ calculator }: Props) {
  const [salary, setSalary] = useState('')
  const [years, setYears] = useState('')
  const [multiplier, setMultiplier] = useState('2')

  const calc = () => {
    const S = parseFloat(salary), Y = parseFloat(years), m = parseFloat(multiplier) / 100
    if (!S || !Y) return null
    const annualPension = S * Y * m
    return { annualPension, monthlyPension: annualPension / 12 }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Final Average Salary" value={salary} onChange={setSalary} placeholder="70000" suffix="$" />
        <CalcField label="Years of Service" value={years} onChange={setYears} placeholder="25" />
        <CalcField label="Multiplier" value={multiplier} onChange={setMultiplier} placeholder="2" suffix="% per year" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Annual Pension" value={fmtMoney(res.annualPension)} />
          <CalcResultCard label="Monthly Pension" value={fmtMoney(res.monthlyPension)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
