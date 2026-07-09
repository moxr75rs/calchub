import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function ROICalculator({ calculator }: Props) {
  const [cost, setCost] = useState('')
  const [returnAmount, setReturnAmount] = useState('')

  const calc = () => {
    const C = parseFloat(cost), R = parseFloat(returnAmount)
    if (!C || !R) return null
    const gain = R - C
    const roi = (gain / C) * 100
    return { gain, roi }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Investment Cost" value={cost} onChange={setCost} placeholder="10000" suffix="$" />
        <CalcField label="Final Value" value={returnAmount} onChange={setReturnAmount} placeholder="14000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Net Gain" value={fmtMoney(res.gain)} color={res.gain >= 0 ? '#10b981' : '#ef4444'} />
          <CalcResultCard label="ROI" value={`${fmt(res.roi)}%`} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
