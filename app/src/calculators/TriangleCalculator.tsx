import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

const toDeg = (rad: number) => (rad * 180) / Math.PI

export default function TriangleCalculator({ calculator }: Props) {
  const [mode, setMode] = useState('sss')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [c, setC] = useState('')
  const [angleC, setAngleC] = useState('')

  const calc = () => {
    if (mode === 'sss') {
      const A = parseFloat(a), B = parseFloat(b), C = parseFloat(c)
      if (!A || !B || !C) return null
      if (A + B <= C || A + C <= B || B + C <= A) return { error: 'Invalid triangle: sum of any two sides must exceed the third.' }
      const angleA = toDeg(Math.acos((B * B + C * C - A * A) / (2 * B * C)))
      const angleB = toDeg(Math.acos((A * A + C * C - B * B) / (2 * A * C)))
      const angleCc = 180 - angleA - angleB
      const s = (A + B + C) / 2
      const area = Math.sqrt(s * (s - A) * (s - B) * (s - C))
      return { sideA: A, sideB: B, sideC: C, angleA, angleB, angleC: angleCc, area, perimeter: A + B + C }
    } else {
      const A = parseFloat(a), B = parseFloat(b), Cang = parseFloat(angleC)
      if (!A || !B || !Cang) return null
      const cRad = (Cang * Math.PI) / 180
      const C = Math.sqrt(A * A + B * B - 2 * A * B * Math.cos(cRad))
      const angleA = toDeg(Math.asin((A * Math.sin(cRad)) / C))
      const angleB = 180 - Cang - angleA
      const area = 0.5 * A * B * Math.sin(cRad)
      return { sideA: A, sideB: B, sideC: C, angleA, angleB, angleC: Cang, area, perimeter: A + B + C }
    }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Mode" value={mode} onChange={setMode} options={[{ value: 'sss', label: 'Three Sides (SSS)' }, { value: 'sas', label: 'Two Sides + Angle (SAS)' }]} />
        <CalcField label="Side a" value={a} onChange={setA} placeholder="5" />
        <CalcField label="Side b" value={b} onChange={setB} placeholder="6" />
        {mode === 'sss' ? (
          <CalcField label="Side c" value={c} onChange={setC} placeholder="7" />
        ) : (
          <CalcField label="Angle C (between a & b)" value={angleC} onChange={setAngleC} placeholder="60" suffix="°" />
        )}
      </CalcGrid>
      {res && 'error' in res && (
        <p className="text-sm text-red-400">{res.error}</p>
      )}
      {res && !('error' in res) && (
        <CalcResults cols={4}>
          <CalcResultCard label="Side c" value={fmt(res.sideC)} />
          <CalcResultCard label="Angle A" value={`${fmt(res.angleA)}°`} />
          <CalcResultCard label="Angle B" value={`${fmt(res.angleB)}°`} />
          <CalcResultCard label="Angle C" value={`${fmt(res.angleC)}°`} />
          <CalcResultCard label="Area" value={fmt(res.area)} color="#7c3aed" />
          <CalcResultCard label="Perimeter" value={fmt(res.perimeter)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
