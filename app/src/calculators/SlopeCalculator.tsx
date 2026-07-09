import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function SlopeCalculator({ calculator }: Props) {
  const [x1, setX1] = useState('')
  const [y1, setY1] = useState('')
  const [x2, setX2] = useState('')
  const [y2, setY2] = useState('')

  const X1 = parseFloat(x1), Y1 = parseFloat(y1), X2 = parseFloat(x2), Y2 = parseFloat(y2)
  const valid = [X1, Y1, X2, Y2].every((n) => !isNaN(n))

  const calc = () => {
    if (!valid) return null
    if (X2 === X1) return { vertical: true }
    const slope = (Y2 - Y1) / (X2 - X1)
    const intercept = Y1 - slope * X1
    const distance = Math.sqrt((X2 - X1) ** 2 + (Y2 - Y1) ** 2)
    const angle = (Math.atan(slope) * 180) / Math.PI
    return {
      vertical: false,
      slope,
      intercept,
      distance,
      angle,
      equation: `y = ${fmt(slope, 4)}x ${intercept >= 0 ? '+' : '-'} ${fmt(Math.abs(intercept), 4)}`,
    }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="x₁" value={x1} onChange={setX1} placeholder="1" />
        <CalcField label="y₁" value={y1} onChange={setY1} placeholder="2" />
        <CalcField label="x₂" value={x2} onChange={setX2} placeholder="4" />
        <CalcField label="y₂" value={y2} onChange={setY2} placeholder="8" />
      </CalcGrid>
      {res && res.vertical && <p className="text-sm text-[#888888]">This is a vertical line (undefined slope): x = {fmt(X1)}</p>}
      {res && !res.vertical && (
        <>
          <CalcResults cols={4}>
            <CalcResultCard label="Slope (m)" value={fmt(res.slope, 4)} color="#7c3aed" />
            <CalcResultCard label="Y-Intercept" value={fmt(res.intercept, 4)} />
            <CalcResultCard label="Distance" value={fmt(res.distance, 4)} />
            <CalcResultCard label="Angle" value={`${fmt(res.angle, 2)}°`} />
          </CalcResults>
          <p className="text-sm text-[#888888] mt-4 mono">Line equation: {res.equation}</p>
        </>
      )}
    </CalcShell>
  )
}
