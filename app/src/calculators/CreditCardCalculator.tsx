import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CreditCardCalculator({ calculator }: Props) {
  const [balance, setBalance] = useState('')
  const [apr, setApr] = useState('')
  const [payment, setPayment] = useState('')

  const calc = () => {
    const B = parseFloat(balance), r = parseFloat(apr) / 100 / 12, pay = parseFloat(payment)
    if (!B || !r || !pay || pay <= B * r) return null
    let bal = B, months = 0, totalInterest = 0
    while (bal > 0 && months < 1200) {
      const interest = bal * r
      totalInterest += interest
      bal = bal + interest - pay
      months++
    }
    return { months, years: months / 12, totalInterest, totalPaid: B + totalInterest }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Current Balance" value={balance} onChange={setBalance} placeholder="5000" suffix="$" />
        <CalcField label="APR" value={apr} onChange={setApr} placeholder="22" suffix="%" step="0.01" />
        <CalcField label="Monthly Payment" value={payment} onChange={setPayment} placeholder="200" suffix="$" />
      </CalcGrid>
      {res ? (
        <CalcResults>
          <CalcResultCard label="Months to Pay Off" value={`${res.months} (${fmt(res.years, 1)} yrs)`} />
          <CalcResultCard label="Total Interest" value={fmtMoney(res.totalInterest)} color="#7c3aed" />
          <CalcResultCard label="Total Paid" value={fmtMoney(res.totalPaid)} />
        </CalcResults>
      ) : (balance && apr && payment) ? (
        <p className="text-sm text-red-400">Monthly payment is too low to ever pay off this balance — increase it.</p>
      ) : null}
    </CalcShell>
  )
}
