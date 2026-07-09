import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function DiscountCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [discount, setDiscount] = useState('')

  const calc = () => {
    const P = parseFloat(price), d = parseFloat(discount) / 100
    if (!P || isNaN(d)) return null
    const savings = P * d
    return { savings, finalPrice: P - savings }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Original Price" value={price} onChange={setPrice} placeholder="100" suffix="$" />
        <CalcField label="Discount" value={discount} onChange={setDiscount} placeholder="25" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="You Save" value={fmtMoney(res.savings)} color="#10b981" />
          <CalcResultCard label="Final Price" value={fmtMoney(res.finalPrice)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
