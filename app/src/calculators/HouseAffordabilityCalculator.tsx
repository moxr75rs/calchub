import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function HouseAffordabilityCalculator({ calculator }: Props) {
  const [income, setIncome] = useState('')
  const [debts, setDebts] = useState('')
  const [downPayment, setDownPayment] = useState('')
  const [rate, setRate] = useState('6.5')
  const [years, setYears] = useState('30')

  const calc = () => {
    const I = parseFloat(income), D = parseFloat(debts) || 0, dp = parseFloat(downPayment) || 0, r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!I || !r || !n) return null
    const maxPayment = I * 0.36 - D
    if (maxPayment <= 0) return null
    const maxLoan = (maxPayment * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n))
    return { maxLoan, maxHomePrice: maxLoan + dp, maxPayment }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Gross Monthly Income" value={income} onChange={setIncome} placeholder="7000" suffix="$" />
        <CalcField label="Other Monthly Debts" value={debts} onChange={setDebts} placeholder="500" suffix="$" />
        <CalcField label="Down Payment" value={downPayment} onChange={setDownPayment} placeholder="40000" suffix="$" />
        <CalcField label="Mortgage Rate" value={rate} onChange={setRate} placeholder="6.5" suffix="%" step="0.01" />
        <CalcField label="Loan Term" value={years} onChange={setYears} placeholder="30" suffix="years" />
      </CalcGrid>
      {res ? (
        <CalcResults cols={2}>
          <CalcResultCard label="Max Home Price" value={fmtMoney(res.maxHomePrice)} />
          <CalcResultCard label="Max Monthly Payment" value={fmtMoney(res.maxPayment)} color="#7c3aed" />
        </CalcResults>
      ) : (income && rate && years) ? (
        <p className="text-sm text-red-400">Your existing debts leave no room for a mortgage payment at the 36% DTI guideline.</p>
      ) : null}
    </CalcShell>
  )
}
