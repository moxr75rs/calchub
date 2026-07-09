import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, CalcTable, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function AmortizationCalculator({ calculator }: Props) {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const P = parseFloat(amount), r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!P || !r || !n) return null
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    let balance = P
    const schedule: (string | number)[][] = []
    for (let i = 1; i <= Math.min(n, 12); i++) {
      const interestPmt = balance * r
      const principalPmt = monthly - interestPmt
      balance -= principalPmt
      schedule.push([i, fmtMoney(monthly), fmtMoney(principalPmt), fmtMoney(interestPmt), fmtMoney(Math.max(0, balance))])
    }
    return { monthly, total: monthly * n, interest: monthly * n - P, schedule }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Loan Amount" value={amount} onChange={setAmount} placeholder="200000" suffix="$" />
        <CalcField label="Interest Rate" value={rate} onChange={setRate} placeholder="5" suffix="%" step="0.01" />
        <CalcField label="Term" value={years} onChange={setYears} placeholder="30" suffix="years" />
      </CalcGrid>
      {res && (
        <>
          <CalcResults>
            <CalcResultCard label="Monthly Payment" value={fmtMoney(res.monthly)} />
            <CalcResultCard label="Total Payment" value={fmtMoney(res.total)} />
            <CalcResultCard label="Total Interest" value={fmtMoney(res.interest)} color="#7c3aed" />
          </CalcResults>
          <CalcTable columns={['Month', 'Payment', 'Principal', 'Interest', 'Balance']} rows={res.schedule} />
        </>
      )}
    </CalcShell>
  )
}
