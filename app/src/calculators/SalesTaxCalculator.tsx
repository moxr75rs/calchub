import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function SalesTaxCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [rate, setRate] = useState('')

  const calc = () => {
    const P = parseFloat(price), r = parseFloat(rate) / 100
    if (!P || isNaN(r)) return null
    const tax = P * r
    return { tax, total: P + tax }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Price (before tax)" value={price} onChange={setPrice} placeholder="100" suffix="$" />
        <CalcField label="Sales Tax Rate" value={rate} onChange={setRate} placeholder="8.5" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Tax Amount" value={fmtMoney(res.tax)} color="#7c3aed" />
          <CalcResultCard label="Total Price" value={fmtMoney(res.total)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
