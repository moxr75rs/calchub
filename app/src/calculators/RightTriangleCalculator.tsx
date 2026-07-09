import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

const toRad = (deg: number) => (deg * Math.PI) / 180
const toDeg = (rad: number) => (rad * 180) / Math.PI

export default function RightTriangleCalculator({ calculator }: Props) {
  const [mode, setMode] = useState('legs')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [angleA, setAngleA] = useState('')

  const calc = () => {
    const A = parseFloat(a)
    if (mode === 'legs') {
      const B = parseFloat(b)
      if (!A || !B) return null
      const c = Math.sqrt(A * A + B * B)
      const angA = toDeg(Math.atan(A / B))
      const area = 0.5 * A * B
      return { a: A, b: B, c, angleA: angA, angleB: 90 - angA, area }
    }
    // leg + angle A
    const angA = parseFloat(angleA)
    if (!A || !angA || angA <= 0 || angA >= 90) return null
    const c = A / Math.sin(toRad(angA))
    const B = A / Math.tan(toRad(angA))
    const area = 0.5 * A * B
    return { a: A, b: B, c, angleA: angA, angleB: 90 - angA, area }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Mode" value={mode} onChange={setMode} options={[{ value: 'legs', label: 'Two Legs (a, b)' }, { value: 'leg-angle', label: 'Leg + Angle A' }]} />
        <CalcField label="Leg a" value={a} onChange={setA} placeholder="3" />
        {mode === 'legs' ? (
          <CalcField label="Leg b" value={b} onChange={setB} placeholder="4" />
        ) : (
          <CalcField label="Angle A" value={angleA} onChange={setAngleA} placeholder="36.87" suffix="°" />
        )}
      </CalcGrid>
      {res && (
        <CalcResults cols={4}>
          <CalcResultCard label="Leg b" value={fmt(res.b, 4)} />
          <CalcResultCard label="Hypotenuse (c)" value={fmt(res.c, 4)} color="#7c3aed" />
          <CalcResultCard label="Angle A" value={`${fmt(res.angleA, 2)}°`} />
          <CalcResultCard label="Angle B" value={`${fmt(res.angleB, 2)}°`} />
          <CalcResultCard label="Area" value={fmt(res.area, 4)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
