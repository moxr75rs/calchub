import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function AreaCalculator({ calculator }: Props) {
  const [shape, setShape] = useState('rectangle')
  const [d1, setD1] = useState('')
  const [d2, setD2] = useState('')

  const labels: Record<string, [string, string?]> = {
    square: ['Side length'],
    rectangle: ['Length', 'Width'],
    triangle: ['Base', 'Height'],
    circle: ['Radius'],
    trapezoid: ['Base 1 + Base 2 (sum)', 'Height'],
    parallelogram: ['Base', 'Height'],
    ellipse: ['Semi-major axis (a)', 'Semi-minor axis (b)'],
  }

  const calc = () => {
    const a = parseFloat(d1), b = parseFloat(d2)
    switch (shape) {
      case 'square': return a ? a * a : null
      case 'rectangle': return a && b ? a * b : null
      case 'triangle': return a && b ? 0.5 * a * b : null
      case 'circle': return a ? Math.PI * a * a : null
      case 'trapezoid': return a && b ? 0.5 * a * b : null
      case 'parallelogram': return a && b ? a * b : null
      case 'ellipse': return a && b ? Math.PI * a * b : null
      default: return null
    }
  }
  const res = calc()
  const fields = labels[shape]

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Shape" value={shape} onChange={setShape} options={[
          { value: 'square', label: 'Square' },
          { value: 'rectangle', label: 'Rectangle' },
          { value: 'triangle', label: 'Triangle' },
          { value: 'circle', label: 'Circle' },
          { value: 'trapezoid', label: 'Trapezoid' },
          { value: 'parallelogram', label: 'Parallelogram' },
          { value: 'ellipse', label: 'Ellipse' },
        ]} />
        <CalcField label={fields[0]} value={d1} onChange={setD1} placeholder="5" />
        {fields[1] && <CalcField label={fields[1]} value={d2} onChange={setD2} placeholder="3" />}
      </CalcGrid>
      {res !== null && (
        <CalcResults cols={1}>
          <CalcResultCard label="Area" value={`${fmt(res, 4)} square units`} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
