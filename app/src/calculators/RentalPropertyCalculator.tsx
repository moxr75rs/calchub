import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function RentalPropertyCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [monthlyRent, setMonthlyRent] = useState('')
  const [expenses, setExpenses] = useState('')
  const [mortgage, setMortgage] = useState('')

  const calc = () => {
    const P = parseFloat(price), R = parseFloat(monthlyRent), E = parseFloat(expenses) || 0, M = parseFloat(mortgage) || 0
    if (!P || !R) return null
    const monthlyCashFlow = R - E - M
    const annualCashFlow = monthlyCashFlow * 12
    const capRate = ((R * 12 - E * 12) / P) * 100
    const cashOnCash = M ? (annualCashFlow / P) * 100 : null
    return { monthlyCashFlow, annualCashFlow, capRate, cashOnCash }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Property Price" value={price} onChange={setPrice} placeholder="200000" suffix="$" />
        <CalcField label="Monthly Rent" value={monthlyRent} onChange={setMonthlyRent} placeholder="1800" suffix="$" />
        <CalcField label="Monthly Expenses" value={expenses} onChange={setExpenses} placeholder="400" suffix="$" />
        <CalcField label="Monthly Mortgage" value={mortgage} onChange={setMortgage} placeholder="900" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Monthly Cash Flow" value={fmtMoney(res.monthlyCashFlow)} color={res.monthlyCashFlow >= 0 ? '#10b981' : '#ef4444'} />
          <CalcResultCard label="Cap Rate" value={`${fmt(res.capRate)}%`} />
          {res.cashOnCash !== null && <CalcResultCard label="Cash-on-Cash Return" value={`${fmt(res.cashOnCash)}%`} color="#7c3aed" />}
        </CalcResults>
      )}
    </CalcShell>
  )
}
