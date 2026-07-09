import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function RefinanceCalculator({ calculator }: Props) {
  const [balance, setBalance] = useState('')
  const [oldRate, setOldRate] = useState('')
  const [oldYearsLeft, setOldYearsLeft] = useState('')
  const [newRate, setNewRate] = useState('')
  const [newYears, setNewYears] = useState('')
  const [closingCosts, setClosingCosts] = useState('')

  const calc = () => {
    const B = parseFloat(balance), r1 = parseFloat(oldRate) / 100 / 12, n1 = parseFloat(oldYearsLeft) * 12
    const r2 = parseFloat(newRate) / 100 / 12, n2 = parseFloat(newYears) * 12, costs = parseFloat(closingCosts) || 0
    if (!B || !r1 || !n1 || !r2 || !n2) return null
    const oldPayment = (B * r1 * Math.pow(1 + r1, n1)) / (Math.pow(1 + r1, n1) - 1)
    const newPayment = (B * r2 * Math.pow(1 + r2, n2)) / (Math.pow(1 + r2, n2) - 1)
    const monthlySavings = oldPayment - newPayment
    const breakEvenMonths = monthlySavings > 0 ? costs / monthlySavings : null
    return { oldPayment, newPayment, monthlySavings, breakEvenMonths }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Current Balance" value={balance} onChange={setBalance} placeholder="250000" suffix="$" />
        <CalcField label="Current Rate" value={oldRate} onChange={setOldRate} placeholder="7" suffix="%" step="0.01" />
        <CalcField label="Years Remaining" value={oldYearsLeft} onChange={setOldYearsLeft} placeholder="25" />
        <CalcField label="New Rate" value={newRate} onChange={setNewRate} placeholder="5.5" suffix="%" step="0.01" />
        <CalcField label="New Term" value={newYears} onChange={setNewYears} placeholder="30" suffix="years" />
        <CalcField label="Closing Costs" value={closingCosts} onChange={setClosingCosts} placeholder="4000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Old Payment" value={fmtMoney(res.oldPayment)} />
          <CalcResultCard label="New Payment" value={fmtMoney(res.newPayment)} />
          <CalcResultCard label="Monthly Savings" value={fmtMoney(res.monthlySavings)} color={res.monthlySavings >= 0 ? '#10b981' : '#ef4444'} />
          {res.breakEvenMonths !== null && (
            <CalcResultCard label="Break-Even Point" value={`${Math.ceil(res.breakEvenMonths)} months`} color="#7c3aed" />
          )}
        </CalcResults>
      )}
    </CalcShell>
  )
}
