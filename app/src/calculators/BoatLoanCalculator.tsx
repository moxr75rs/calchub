import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function BoatLoanCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [downPayment, setDownPayment] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const P = parseFloat(price) - (parseFloat(downPayment) || 0), r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!P || !r || !n) return null
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { monthly, total: monthly * n, interest: monthly * n - P }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Boat Price" value={price} onChange={setPrice} placeholder="40000" suffix="$" />
        <CalcField label="Down Payment" value={downPayment} onChange={setDownPayment} placeholder="5000" suffix="$" />
        <CalcField label="Interest Rate" value={rate} onChange={setRate} placeholder="7" suffix="%" step="0.01" />
        <CalcField label="Term" value={years} onChange={setYears} placeholder="10" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Monthly Payment" value={fmtMoney(res.monthly)} />
          <CalcResultCard label="Total Payment" value={fmtMoney(res.total)} />
          <CalcResultCard label="Total Interest" value={fmtMoney(res.interest)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
