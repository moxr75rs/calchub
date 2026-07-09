import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function BusinessLoanCalculator({ calculator }: Props) {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')
  const [fees, setFees] = useState('')

  const calc = () => {
    const P = parseFloat(amount), r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12, F = parseFloat(fees) || 0
    if (!P || !r || !n) return null
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { monthly, total: monthly * n + F, interest: monthly * n - P }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Loan Amount" value={amount} onChange={setAmount} placeholder="50000" suffix="$" />
        <CalcField label="Interest Rate" value={rate} onChange={setRate} placeholder="8" suffix="%" step="0.01" />
        <CalcField label="Term" value={years} onChange={setYears} placeholder="5" suffix="years" />
        <CalcField label="Origination Fees" value={fees} onChange={setFees} placeholder="500" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Monthly Payment" value={fmtMoney(res.monthly)} />
          <CalcResultCard label="Total Cost" value={fmtMoney(res.total)} />
          <CalcResultCard label="Total Interest" value={fmtMoney(res.interest)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
