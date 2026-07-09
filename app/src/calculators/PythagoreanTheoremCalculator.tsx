import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function PythagoreanTheoremCalculator({ calculator }: Props) {
  const [solveFor, setSolveFor] = useState('c')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [c, setC] = useState('')

  const calc = () => {
    const A = parseFloat(a), B = parseFloat(b), C = parseFloat(c)
    if (solveFor === 'c') {
      if (!A || !B) return null
      return { label: 'Hypotenuse (c)', value: Math.sqrt(A * A + B * B) }
    }
    if (solveFor === 'b') {
      if (!A || !C || C <= A) return null
      return { label: 'Side b', value: Math.sqrt(C * C - A * A) }
    }
    if (!B || !C || C <= B) return null
    return { label: 'Side a', value: Math.sqrt(C * C - B * B) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Solve For" value={solveFor} onChange={setSolveFor} options={[
          { value: 'c', label: 'Hypotenuse (c)' },
          { value: 'a', label: 'Leg a' },
          { value: 'b', label: 'Leg b' },
        ]} />
        {solveFor !== 'a' && <CalcField label="Leg a" value={a} onChange={setA} placeholder="3" />}
        {solveFor !== 'b' && <CalcField label="Leg b" value={b} onChange={setB} placeholder="4" />}
        {solveFor !== 'c' && <CalcField label="Hypotenuse (c)" value={c} onChange={setC} placeholder="5" />}
      </CalcGrid>
      {res && (
        <CalcResults cols={1}>
          <CalcResultCard label={res.label} value={fmt(res.value, 6)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
