import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function PaybackPeriodCalculator({ calculator }: Props) {
  const [investment, setInvestment] = useState('')
  const [annualCashFlow, setAnnualCashFlow] = useState('')

  const calc = () => {
    const I = parseFloat(investment), C = parseFloat(annualCashFlow)
    if (!I || !C) return null
    const years = I / C
    return { years, months: years * 12 }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Initial Investment" value={investment} onChange={setInvestment} placeholder="50000" suffix="$" />
        <CalcField label="Annual Cash Flow" value={annualCashFlow} onChange={setAnnualCashFlow} placeholder="12000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Payback Period" value={`${fmt(res.years)} years`} color="#7c3aed" />
          <CalcResultCard label="In Months" value={`${fmt(res.months, 0)} months`} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
