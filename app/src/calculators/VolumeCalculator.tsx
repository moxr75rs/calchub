import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function VolumeCalculator({ calculator }: Props) {
  const [shape, setShape] = useState('cube')
  const [d1, setD1] = useState('')
  const [d2, setD2] = useState('')
  const [d3, setD3] = useState('')

  const labels: Record<string, [string, string?, string?]> = {
    cube: ['Side length'],
    sphere: ['Radius'],
    cylinder: ['Radius', 'Height'],
    cone: ['Radius', 'Height'],
    'rectangular-prism': ['Length', 'Width', 'Height'],
    pyramid: ['Base length', 'Base width', 'Height'],
  }

  const calc = () => {
    const a = parseFloat(d1), b = parseFloat(d2), h = parseFloat(d3)
    switch (shape) {
      case 'cube':
        if (!a) return null
        return a ** 3
      case 'sphere':
        if (!a) return null
        return (4 / 3) * Math.PI * a ** 3
      case 'cylinder':
        if (!a || !b) return null
        return Math.PI * a * a * b
      case 'cone':
        if (!a || !b) return null
        return (1 / 3) * Math.PI * a * a * b
      case 'rectangular-prism':
        if (!a || !b || !h) return null
        return a * b * h
      case 'pyramid':
        if (!a || !b || !h) return null
        return (1 / 3) * a * b * h
      default:
        return null
    }
  }
  const res = calc()
  const fields = labels[shape]

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField
          label="Shape"
          value={shape}
          onChange={setShape}
          options={[
            { value: 'cube', label: 'Cube' },
            { value: 'sphere', label: 'Sphere' },
            { value: 'cylinder', label: 'Cylinder' },
            { value: 'cone', label: 'Cone' },
            { value: 'rectangular-prism', label: 'Rectangular Prism' },
            { value: 'pyramid', label: 'Pyramid' },
          ]}
        />
        <CalcField label={fields[0]} value={d1} onChange={setD1} placeholder="4" />
        {fields[1] && <CalcField label={fields[1]} value={d2} onChange={setD2} placeholder="5" />}
        {fields[2] && <CalcField label={fields[2]} value={d3} onChange={setD3} placeholder="6" />}
      </CalcGrid>
      {res !== null && (
        <CalcResults cols={1}>
          <CalcResultCard label="Volume" value={`${fmt(res, 4)} cubic units`} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
