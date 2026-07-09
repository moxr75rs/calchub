import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function APRCalculator({ calculator }: Props) {
  const [amount, setAmount] = useState('')
  const [fees, setFees] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const P = parseFloat(amount), F = parseFloat(fees) || 0, r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!P || !r || !n) return null
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    // Solve for APR rate given adjusted principal (P - F) yields same payment
    const netAmount = P - F
    let lo = 0, hi = 1
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2
      const rm = mid / 12
      const pmt = rm === 0 ? netAmount / n : (netAmount * rm * Math.pow(1 + rm, n)) / (Math.pow(1 + rm, n) - 1)
      if (pmt > monthly) hi = mid; else lo = mid
    }
    return { apr: lo * 100, monthly }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Loan Amount" value={amount} onChange={setAmount} placeholder="20000" suffix="$" />
        <CalcField label="Fees & Closing Costs" value={fees} onChange={setFees} placeholder="500" suffix="$" />
        <CalcField label="Stated Interest Rate" value={rate} onChange={setRate} placeholder="6" suffix="%" step="0.01" />
        <CalcField label="Term" value={years} onChange={setYears} placeholder="5" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Effective APR" value={`${fmt(res.apr)}%`} color="#7c3aed" />
          <CalcResultCard label="Monthly Payment" value={`$${fmt(res.monthly)}`} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
