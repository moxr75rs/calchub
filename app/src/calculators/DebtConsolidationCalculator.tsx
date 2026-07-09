import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function DebtConsolidationCalculator({ calculator }: Props) {
  const [totalDebt, setTotalDebt] = useState('')
  const [currentPayment, setCurrentPayment] = useState('')
  const [newRate, setNewRate] = useState('')
  const [newYears, setNewYears] = useState('')

  const calc = () => {
    const D = parseFloat(totalDebt), r = parseFloat(newRate) / 100 / 12, n = parseFloat(newYears) * 12, oldPay = parseFloat(currentPayment)
    if (!D || !r || !n) return null
    const newPayment = (D * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const monthlySavings = oldPay ? oldPay - newPayment : null
    return { newPayment, total: newPayment * n, monthlySavings }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Total Debt" value={totalDebt} onChange={setTotalDebt} placeholder="20000" suffix="$" />
        <CalcField label="Current Monthly Payments" value={currentPayment} onChange={setCurrentPayment} placeholder="800" suffix="$" />
        <CalcField label="New Loan Rate" value={newRate} onChange={setNewRate} placeholder="9" suffix="%" step="0.01" />
        <CalcField label="New Loan Term" value={newYears} onChange={setNewYears} placeholder="4" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="New Monthly Payment" value={fmtMoney(res.newPayment)} />
          <CalcResultCard label="Total Repayment" value={fmtMoney(res.total)} />
          {res.monthlySavings !== null && (
            <CalcResultCard label="Monthly Savings" value={fmtMoney(res.monthlySavings)} color={res.monthlySavings >= 0 ? '#10b981' : '#ef4444'} />
          )}
        </CalcResults>
      )}
    </CalcShell>
  )
}
