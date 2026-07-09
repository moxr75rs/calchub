import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function DownPaymentCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [pct, setPct] = useState('20')

  const calc = () => {
    const P = parseFloat(price), p = parseFloat(pct) / 100
    if (!P || isNaN(p)) return null
    const down = P * p
    return { down, loanAmount: P - down }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Home Price" value={price} onChange={setPrice} placeholder="350000" suffix="$" />
        <CalcField label="Down Payment %" value={pct} onChange={setPct} placeholder="20" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Down Payment Needed" value={fmtMoney(res.down)} />
          <CalcResultCard label="Remaining Loan Amount" value={fmtMoney(res.loanAmount)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
