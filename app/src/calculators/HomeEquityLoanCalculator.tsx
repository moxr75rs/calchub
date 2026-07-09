import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function HomeEquityLoanCalculator({ calculator }: Props) {
  const [homeValue, setHomeValue] = useState('')
  const [owed, setOwed] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('10')

  const calc = () => {
    const V = parseFloat(homeValue), O = parseFloat(owed), r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!V || !r || !n) return null
    const maxEquityLoan = V * 0.85 - (O || 0)
    if (maxEquityLoan <= 0) return { maxEquityLoan: 0, monthly: 0 }
    const monthly = (maxEquityLoan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { maxEquityLoan, monthly }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Home Value" value={homeValue} onChange={setHomeValue} placeholder="400000" suffix="$" />
        <CalcField label="Amount Owed on Mortgage" value={owed} onChange={setOwed} placeholder="200000" suffix="$" />
        <CalcField label="Interest Rate" value={rate} onChange={setRate} placeholder="8" suffix="%" step="0.01" />
        <CalcField label="Term" value={years} onChange={setYears} placeholder="10" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Max Available Equity Loan (85% LTV)" value={fmtMoney(res.maxEquityLoan)} />
          <CalcResultCard label="Est. Monthly Payment" value={fmtMoney(res.monthly)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
