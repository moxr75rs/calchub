import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function SavingsCalculator({ calculator }: Props) {
  const [initial, setInitial] = useState('')
  const [monthly, setMonthly] = useState('')
  const [years, setYears] = useState('')
  const [rate, setRate] = useState('')

  const calc = () => {
    const P = parseFloat(initial) || 0, M = parseFloat(monthly) || 0, t = parseFloat(years), r = parseFloat(rate) / 100 / 12, n = t * 12
    if (!t || (!M && !P)) return null
    const fv = r ? P * Math.pow(1 + r, n) + M * ((Math.pow(1 + r, n) - 1) / r) : P + M * n
    return { fv, contributed: P + M * n, growth: fv - (P + M * n) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Initial Savings" value={initial} onChange={setInitial} placeholder="1000" suffix="$" />
        <CalcField label="Monthly Deposit" value={monthly} onChange={setMonthly} placeholder="200" suffix="$" />
        <CalcField label="Time Period" value={years} onChange={setYears} placeholder="10" suffix="years" />
        <CalcField label="Annual Interest Rate" value={rate} onChange={setRate} placeholder="4" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Final Balance" value={fmtMoney(res.fv)} />
          <CalcResultCard label="Total Contributed" value={fmtMoney(res.contributed)} />
          <CalcResultCard label="Interest Earned" value={fmtMoney(res.growth)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
