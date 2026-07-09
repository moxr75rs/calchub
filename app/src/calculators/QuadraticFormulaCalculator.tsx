import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function QuadraticFormulaCalculator({ calculator }: Props) {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [c, setC] = useState('')

  const A = parseFloat(a), B = parseFloat(b), C = parseFloat(c)
  const valid = !isNaN(A) && A !== 0 && !isNaN(B) && !isNaN(C)

  const calc = () => {
    if (!valid) return null
    const discriminant = B * B - 4 * A * C
    if (discriminant > 0) {
      const x1 = (-B + Math.sqrt(discriminant)) / (2 * A)
      const x2 = (-B - Math.sqrt(discriminant)) / (2 * A)
      return { discriminant, type: 'Two real roots', x1: fmt(x1, 6), x2: fmt(x2, 6) }
    } else if (discriminant === 0) {
      const x = -B / (2 * A)
      return { discriminant, type: 'One repeated real root', x1: fmt(x, 6), x2: null }
    } else {
      const real = -B / (2 * A)
      const imag = Math.sqrt(-discriminant) / (2 * A)
      return { discriminant, type: 'Two complex roots', x1: `${fmt(real, 6)} + ${fmt(Math.abs(imag), 6)}i`, x2: `${fmt(real, 6)} - ${fmt(Math.abs(imag), 6)}i` }
    }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="a" value={a} onChange={setA} placeholder="1" />
        <CalcField label="b" value={b} onChange={setB} placeholder="-3" />
        <CalcField label="c" value={c} onChange={setC} placeholder="2" />
      </CalcGrid>
      {a && A === 0 && <p className="text-sm text-red-400 mb-4">Coefficient "a" cannot be zero for a quadratic equation.</p>}
      {res && (
        <>
          <p className="text-sm text-[#888888] mb-4">{res.type} (discriminant = {fmt(res.discriminant, 4)})</p>
          <CalcResults cols={2}>
            <CalcResultCard label="x₁" value={res.x1} color="#7c3aed" />
            {res.x2 !== null && <CalcResultCard label="x₂" value={res.x2} color="#7c3aed" />}
          </CalcResults>
        </>
      )}
    </CalcShell>
  )
}
