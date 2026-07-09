import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

function factorial(n: number): number {
  if (n < 0) return NaN
  let result = 1
  for (let i = 2; i <= n; i++) result *= i
  return result
}

export default function PermutationCombinationCalculator({ calculator }: Props) {
  const [n, setN] = useState('')
  const [r, setR] = useState('')

  const N = parseInt(n), R = parseInt(r)
  const valid = !isNaN(N) && !isNaN(R) && N >= 0 && R >= 0 && R <= N

  const nPr = valid ? factorial(N) / factorial(N - R) : null
  const nCr = valid ? nPr! / factorial(R) : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="n (total items)" value={n} onChange={setN} placeholder="10" />
        <CalcField label="r (items chosen)" value={r} onChange={setR} placeholder="3" />
      </CalcGrid>
      {n && r && !valid && <p className="text-sm text-red-400 mb-4">n and r must be non-negative integers with r ≤ n.</p>}
      {valid && (
        <CalcResults cols={2}>
          <CalcResultCard label="Permutations (nPr)" value={nPr!.toLocaleString()} color="#7c3aed" />
          <CalcResultCard label="Combinations (nCr)" value={nCr!.toLocaleString()} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
