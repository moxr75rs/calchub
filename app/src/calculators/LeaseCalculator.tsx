import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function LeaseCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [residual, setResidual] = useState('')
  const [months, setMonths] = useState('')
  const [rate, setRate] = useState('')

  const calc = () => {
    const P = parseFloat(price), R = parseFloat(residual), n = parseFloat(months), r = parseFloat(rate) / 100 / 24
    if (!P || !R || !n) return null
    const depreciation = (P - R) / n
    const financeCharge = (P + R) * r
    const monthly = depreciation + financeCharge
    return { depreciation, financeCharge, monthly, total: monthly * n }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Vehicle Price" value={price} onChange={setPrice} placeholder="35000" suffix="$" />
        <CalcField label="Residual Value" value={residual} onChange={setResidual} placeholder="20000" suffix="$" />
        <CalcField label="Lease Term" value={months} onChange={setMonths} placeholder="36" suffix="months" />
        <CalcField label="Money Factor Rate" value={rate} onChange={setRate} placeholder="4" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Monthly Payment" value={fmtMoney(res.monthly)} />
          <CalcResultCard label="Depreciation Portion" value={fmtMoney(res.depreciation)} />
          <CalcResultCard label="Finance Charge Portion" value={fmtMoney(res.financeCharge)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
