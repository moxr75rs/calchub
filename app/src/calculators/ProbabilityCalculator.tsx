import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function ProbabilityCalculator({ calculator }: Props) {
  const [mode, setMode] = useState('single')
  const [favorable, setFavorable] = useState('')
  const [total, setTotal] = useState('')
  const [pA, setPA] = useState('')
  const [pB, setPB] = useState('')

  const calc = () => {
    if (mode === 'single') {
      const f = parseFloat(favorable), t = parseFloat(total)
      if (!t || isNaN(f) || f > t) return null
      return { label: 'P(Event)', value: `${fmt((f / t) * 100)}% (${fmt(f / t, 4)})` }
    }
    const A = parseFloat(pA) / 100, B = parseFloat(pB) / 100
    if (isNaN(A) || isNaN(B)) return null
    if (mode === 'and') {
      return { label: 'P(A and B) — independent events', value: `${fmt(A * B * 100)}% (${fmt(A * B, 4)})` }
    }
    const pOr = A + B - A * B
    return { label: 'P(A or B) — independent events', value: `${fmt(pOr * 100)}% (${fmt(pOr, 4)})` }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Mode" value={mode} onChange={setMode} options={[
          { value: 'single', label: 'Single Event' },
          { value: 'and', label: 'A and B (both occur)' },
          { value: 'or', label: 'A or B (either occurs)' },
        ]} />
        {mode === 'single' ? (
          <>
            <CalcField label="Favorable Outcomes" value={favorable} onChange={setFavorable} placeholder="3" />
            <CalcField label="Total Outcomes" value={total} onChange={setTotal} placeholder="6" />
          </>
        ) : (
          <>
            <CalcField label="P(A)" value={pA} onChange={setPA} placeholder="50" suffix="%" />
            <CalcField label="P(B)" value={pB} onChange={setPB} placeholder="30" suffix="%" />
          </>
        )}
      </CalcGrid>
      {res && (
        <CalcResults cols={1}>
          <CalcResultCard label={res.label} value={res.value} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
