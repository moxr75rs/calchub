import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'
import { primeFactorization } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function PrimeFactorizationCalculator({ calculator }: Props) {
  const [value, setValue] = useState('')
  const n = parseInt(value)
  const valid = !isNaN(n) && n > 1
  const factors = valid ? primeFactorization(n) : []

  const expression = factors.map((f) => (f.exp > 1 ? `${f.prime}^${f.exp}` : `${f.prime}`)).join(' × ')

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="mb-6 max-w-xs">
        <CalcField label="Number" value={value} onChange={setValue} placeholder="360" />
      </div>
      {value && !valid && <p className="text-sm text-red-400 mb-4">Please enter a whole number greater than 1.</p>}
      {valid && (
        <>
          <CalcResults cols={1}>
            <CalcResultCard label="Prime Factorization" value={expression || `${n}`} color="#7c3aed" />
          </CalcResults>
          <div className="mt-6 bg-[#1a1a1a] border border-[#222] rounded-xl p-4">
            <p className="text-xs text-[#888888] mb-2">Prime Factors</p>
            <p className="text-sm text-[#f0f0f0] mono">{factors.map((f) => f.prime).join(', ') || 'None (this is a prime number)'}</p>
          </div>
        </>
      )}
    </CalcShell>
  )
}
