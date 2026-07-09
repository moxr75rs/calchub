import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CreditCardPayoffCalculator({ calculator }: Props) {
  const [balance, setBalance] = useState('')
  const [apr, setApr] = useState('')
  const [months, setMonths] = useState('')

  const calc = () => {
    const B = parseFloat(balance), r = parseFloat(apr) / 100 / 12, n = parseFloat(months)
    if (!B || !r || !n) return null
    const payment = (B * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { payment, total: payment * n, interest: payment * n - B }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Balance" value={balance} onChange={setBalance} placeholder="5000" suffix="$" />
        <CalcField label="APR" value={apr} onChange={setApr} placeholder="20" suffix="%" step="0.01" />
        <CalcField label="Payoff Goal" value={months} onChange={setMonths} placeholder="24" suffix="months" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Required Monthly Payment" value={fmtMoney(res.payment)} />
          <CalcResultCard label="Total Interest" value={fmtMoney(res.interest)} color="#7c3aed" />
          <CalcResultCard label="Total Paid" value={fmtMoney(res.total)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
