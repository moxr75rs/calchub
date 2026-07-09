import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function MarginCalculator({ calculator }: Props) {
  const [cost, setCost] = useState('')
  const [revenue, setRevenue] = useState('')

  const calc = () => {
    const C = parseFloat(cost), R = parseFloat(revenue)
    if (!C || !R) return null
    const profit = R - C
    const margin = (profit / R) * 100
    const markup = (profit / C) * 100
    return { profit, margin, markup }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Cost" value={cost} onChange={setCost} placeholder="50" suffix="$" />
        <CalcField label="Revenue (Sale Price)" value={revenue} onChange={setRevenue} placeholder="80" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Profit" value={fmtMoney(res.profit)} />
          <CalcResultCard label="Profit Margin" value={`${fmt(res.margin)}%`} color="#7c3aed" />
          <CalcResultCard label="Markup" value={`${fmt(res.markup)}%`} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
