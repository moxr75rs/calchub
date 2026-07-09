import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'
import { gcd } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function RatioCalculator({ calculator }: Props) {
  const [mode, setMode] = useState('simplify')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [c, setC] = useState('')

  const calc = () => {
    if (mode === 'simplify') {
      const A = parseFloat(a), B = parseFloat(b)
      if (!A || !B) return null
      const g = gcd(A, B)
      return { label: 'Simplified Ratio', value: `${A / g} : ${B / g}` }
    }
    const A = parseFloat(a), B = parseFloat(b), C = parseFloat(c)
    if (!A || !B || !C) return null
    const D = (B * C) / A
    return { label: 'Solve for x (a:b = c:x)', value: fmt(D, 4) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Mode" value={mode} onChange={setMode} options={[{ value: 'simplify', label: 'Simplify a Ratio' }, { value: 'solve', label: 'Solve a Proportion' }]} />
        <CalcField label="a" value={a} onChange={setA} placeholder="4" />
        <CalcField label="b" value={b} onChange={setB} placeholder="8" />
        {mode === 'solve' && <CalcField label="c" value={c} onChange={setC} placeholder="10" />}
      </CalcGrid>
      {mode === 'solve' && (
        <p className="text-xs text-[#666] mb-4">Solves for x in the proportion a : b = c : x</p>
      )}
      {res && (
        <CalcResults cols={1}>
          <CalcResultCard label={res.label} value={res.value} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
