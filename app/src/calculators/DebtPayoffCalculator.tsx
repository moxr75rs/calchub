import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function DebtPayoffCalculator({ calculator }: Props) {
  const [balance, setBalance] = useState('')
  const [apr, setApr] = useState('')
  const [payment, setPayment] = useState('')

  const calc = () => {
    const B = parseFloat(balance), r = parseFloat(apr) / 100 / 12, pay = parseFloat(payment)
    if (!B || !pay || pay <= B * r) return null
    let bal = B, months = 0, totalInterest = 0
    while (bal > 0 && months < 1200) {
      const interest = bal * r
      totalInterest += interest
      bal = bal + interest - pay
      months++
    }
    return { months, years: months / 12, totalInterest }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Debt Balance" value={balance} onChange={setBalance} placeholder="10000" suffix="$" />
        <CalcField label="Interest Rate" value={apr} onChange={setApr} placeholder="10" suffix="%" step="0.01" />
        <CalcField label="Monthly Payment" value={payment} onChange={setPayment} placeholder="400" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Time to Debt-Free" value={`${res.months} months (${fmt(res.years, 1)} yrs)`} />
          <CalcResultCard label="Total Interest Paid" value={fmtMoney(res.totalInterest)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
