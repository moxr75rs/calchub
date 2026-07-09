import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function AutoLeaseCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [downPayment, setDownPayment] = useState('')
  const [residual, setResidual] = useState('')
  const [months, setMonths] = useState('')
  const [rate, setRate] = useState('')

  const calc = () => {
    const P = parseFloat(price) - (parseFloat(downPayment) || 0), R = parseFloat(residual), n = parseFloat(months), r = parseFloat(rate) / 100 / 24
    if (!P || !R || !n) return null
    const depreciation = (P - R) / n
    const financeCharge = (P + R) * r
    const monthly = depreciation + financeCharge
    return { monthly, total: monthly * n + (parseFloat(downPayment) || 0) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Vehicle Price" value={price} onChange={setPrice} placeholder="32000" suffix="$" />
        <CalcField label="Down Payment" value={downPayment} onChange={setDownPayment} placeholder="2000" suffix="$" />
        <CalcField label="Residual Value" value={residual} onChange={setResidual} placeholder="18000" suffix="$" />
        <CalcField label="Lease Term" value={months} onChange={setMonths} placeholder="36" suffix="months" />
        <CalcField label="Money Factor Rate" value={rate} onChange={setRate} placeholder="4.5" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Monthly Lease Payment" value={fmtMoney(res.monthly)} />
          <CalcResultCard label="Total Cost of Lease" value={fmtMoney(res.total)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
