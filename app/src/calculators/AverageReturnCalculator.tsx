import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function AverageReturnCalculator({ calculator }: Props) {
  const [returns, setReturns] = useState('')

  const calc = () => {
    const arr = returns.split(',').map((s) => parseFloat(s.trim())).filter((n) => !isNaN(n))
    if (arr.length === 0) return null
    const arithmeticMean = arr.reduce((a, b) => a + b, 0) / arr.length
    const growthFactors = arr.map((r) => 1 + r / 100)
    const product = growthFactors.reduce((a, b) => a * b, 1)
    const cagr = (Math.pow(product, 1 / arr.length) - 1) * 100
    return { arithmeticMean, cagr }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={1}>
        <CalcField label="Annual Returns % (comma-separated)" value={returns} onChange={setReturns} placeholder="10, -5, 15, 8, 12" type="text" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Arithmetic Average" value={`${fmt(res.arithmeticMean)}%`} />
          <CalcResultCard label="Geometric Average (CAGR)" value={`${fmt(res.cagr)}%`} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
