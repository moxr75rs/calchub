import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function MortgagePayoffCalculator({ calculator }: Props) {
  const [balance, setBalance] = useState('')
  const [rate, setRate] = useState('')
  const [payment, setPayment] = useState('')
  const [extra, setExtra] = useState('')

  const calc = () => {
    const B = parseFloat(balance), r = parseFloat(rate) / 100 / 12, pay = parseFloat(payment), ex = parseFloat(extra) || 0
    if (!B || !r || !pay) return null
    const simulate = (extraPay: number) => {
      let bal = B, months = 0, totalInterest = 0
      while (bal > 0 && months < 1200) {
        const interest = bal * r
        totalInterest += interest
        bal = bal + interest - pay - extraPay
        months++
      }
      return { months, totalInterest }
    }
    const base = simulate(0)
    const withExtra = simulate(ex)
    return { base, withExtra, monthsSaved: base.months - withExtra.months, interestSaved: base.totalInterest - withExtra.totalInterest }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Remaining Balance" value={balance} onChange={setBalance} placeholder="250000" suffix="$" />
        <CalcField label="Interest Rate" value={rate} onChange={setRate} placeholder="5.5" suffix="%" step="0.01" />
        <CalcField label="Current Monthly Payment" value={payment} onChange={setPayment} placeholder="1500" suffix="$" />
        <CalcField label="Extra Monthly Payment" value={extra} onChange={setExtra} placeholder="200" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Payoff Time (No Extra)" value={`${res.base.months} mo`} />
          <CalcResultCard label="Payoff Time (With Extra)" value={`${res.withExtra.months} mo`} color="#10b981" />
          <CalcResultCard label="Interest Saved" value={fmtMoney(res.interestSaved)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
