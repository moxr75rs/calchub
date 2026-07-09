import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function IRRCalculator({ calculator }: Props) {
  const [initial, setInitial] = useState('')
  const [cashflows, setCashflows] = useState('')

  const calc = () => {
    const I = parseFloat(initial)
    const flows = cashflows.split(',').map((s) => parseFloat(s.trim())).filter((n) => !isNaN(n))
    if (!I || flows.length === 0) return null
    const allFlows = [-I, ...flows]
    const npv = (rate: number) => allFlows.reduce((sum, cf, t) => sum + cf / Math.pow(1 + rate, t), 0)
    let lo = -0.99, hi = 5
    for (let i = 0; i < 200; i++) {
      const mid = (lo + hi) / 2
      if (npv(mid) > 0) lo = mid; else hi = mid
    }
    return { irr: lo * 100 }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Initial Investment" value={initial} onChange={setInitial} placeholder="10000" suffix="$" />
        <CalcField label="Annual Cash Flows (comma-separated)" value={cashflows} onChange={setCashflows} placeholder="3000, 4000, 5000, 6000" type="text" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Internal Rate of Return" value={`${fmt(res.irr)}%`} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
