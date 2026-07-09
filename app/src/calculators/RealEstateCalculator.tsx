import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function RealEstateCalculator({ calculator }: Props) {
  const [purchasePrice, setPurchasePrice] = useState('')
  const [salePrice, setSalePrice] = useState('')
  const [costs, setCosts] = useState('')

  const calc = () => {
    const P = parseFloat(purchasePrice), S = parseFloat(salePrice), C = parseFloat(costs) || 0
    if (!P || !S) return null
    const profit = S - P - C
    const roi = (profit / (P + C)) * 100
    return { profit, roi }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Purchase Price" value={purchasePrice} onChange={setPurchasePrice} placeholder="250000" suffix="$" />
        <CalcField label="Sale Price" value={salePrice} onChange={setSalePrice} placeholder="310000" suffix="$" />
        <CalcField label="Additional Costs" value={costs} onChange={setCosts} placeholder="15000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Net Profit" value={fmtMoney(res.profit)} color={res.profit >= 0 ? '#10b981' : '#ef4444'} />
          <CalcResultCard label="Return on Investment" value={`${fmt(res.roi)}%`} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
