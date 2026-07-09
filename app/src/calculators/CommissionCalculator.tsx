import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CommissionCalculator({ calculator }: Props) {
  const [saleAmount, setSaleAmount] = useState('')
  const [rate, setRate] = useState('')

  const calc = () => {
    const S = parseFloat(saleAmount), r = parseFloat(rate) / 100
    if (!S || isNaN(r)) return null
    const commission = S * r
    return { commission, net: S - commission }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Sale Amount" value={saleAmount} onChange={setSaleAmount} placeholder="10000" suffix="$" />
        <CalcField label="Commission Rate" value={rate} onChange={setRate} placeholder="5" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Commission Earned" value={fmtMoney(res.commission)} color="#7c3aed" />
          <CalcResultCard label="Net to Seller" value={fmtMoney(res.net)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
