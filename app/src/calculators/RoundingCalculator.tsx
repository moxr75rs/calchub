import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function RoundingCalculator({ calculator }: Props) {
  const [value, setValue] = useState('')
  const [mode, setMode] = useState('decimal')
  const [places, setPlaces] = useState('2')

  const V = parseFloat(value)
  const P = parseInt(places)
  const valid = !isNaN(V) && !isNaN(P)

  const calc = () => {
    if (!valid) return null
    if (mode === 'decimal') {
      const factor = Math.pow(10, P)
      return (Math.round(V * factor) / factor).toString()
    }
    if (mode === 'nearest') {
      return (Math.round(V / P) * P).toString()
    }
    // significant figures
    if (V === 0) return '0'
    const d = Math.ceil(Math.log10(Math.abs(V)))
    const power = P - d
    const factor = Math.pow(10, power)
    return (Math.round(V * factor) / factor).toString()
  }
  const result = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Number" value={value} onChange={setValue} placeholder="3.14159" />
        <CalcField label="Round Mode" value={mode} onChange={setMode} options={[
          { value: 'decimal', label: 'Decimal Places' },
          { value: 'nearest', label: 'Nearest Multiple' },
          { value: 'sigfig', label: 'Significant Figures' },
        ]} />
        <CalcField label={mode === 'nearest' ? 'Multiple of' : mode === 'sigfig' ? 'Sig. Figures' : 'Decimal Places'} value={places} onChange={setPlaces} placeholder="2" />
      </CalcGrid>
      {result !== null && (
        <CalcResults cols={1}>
          <CalcResultCard label="Rounded Result" value={result} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
