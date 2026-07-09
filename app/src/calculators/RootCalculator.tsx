import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function RootCalculator({ calculator }: Props) {
  const [value, setValue] = useState('')
  const [degree, setDegree] = useState('2')

  const V = parseFloat(value)
  const N = parseFloat(degree)
  const valid = !isNaN(V) && !isNaN(N) && N !== 0

  const calc = () => {
    if (!valid) return null
    if (V < 0) {
      if (Number.isInteger(N) && N % 2 !== 0) {
        return -Math.pow(-V, 1 / N)
      }
      return null // even root of negative number is not real
    }
    return Math.pow(V, 1 / N)
  }
  const result = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Number" value={value} onChange={setValue} placeholder="64" />
        <CalcField label="Root Degree (n)" value={degree} onChange={setDegree} placeholder="2 for square root, 3 for cube root" />
      </CalcGrid>
      {valid && result === null && <p className="text-sm text-red-400 mb-4">The even root of a negative number is not a real number.</p>}
      {result !== null && (
        <CalcResults cols={1}>
          <CalcResultCard label={`${fmt(N, 0)}√${fmt(V, 4)}`} value={fmt(result, 8)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
