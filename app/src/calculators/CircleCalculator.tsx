import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CircleCalculator({ calculator }: Props) {
  const [knownField, setKnownField] = useState('radius')
  const [value, setValue] = useState('')

  const calc = () => {
    const v = parseFloat(value)
    if (!v || v <= 0) return null
    let r: number
    switch (knownField) {
      case 'radius': r = v; break
      case 'diameter': r = v / 2; break
      case 'circumference': r = v / (2 * Math.PI); break
      case 'area': r = Math.sqrt(v / Math.PI); break
      default: r = v
    }
    return {
      radius: r,
      diameter: 2 * r,
      circumference: 2 * Math.PI * r,
      area: Math.PI * r * r,
    }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Known Value" value={knownField} onChange={setKnownField} options={[
          { value: 'radius', label: 'Radius' },
          { value: 'diameter', label: 'Diameter' },
          { value: 'circumference', label: 'Circumference' },
          { value: 'area', label: 'Area' },
        ]} />
        <CalcField label="Value" value={value} onChange={setValue} placeholder="5" />
      </CalcGrid>
      {res && (
        <CalcResults cols={4}>
          <CalcResultCard label="Radius" value={fmt(res.radius, 4)} color="#7c3aed" />
          <CalcResultCard label="Diameter" value={fmt(res.diameter, 4)} />
          <CalcResultCard label="Circumference" value={fmt(res.circumference, 4)} />
          <CalcResultCard label="Area" value={fmt(res.area, 4)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
