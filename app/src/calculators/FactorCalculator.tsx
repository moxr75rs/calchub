import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'
import { factorsOf, isPrime } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function FactorCalculator({ calculator }: Props) {
  const [value, setValue] = useState('')
  const n = parseInt(value)
  const valid = !isNaN(n) && n > 0
  const factors = valid ? factorsOf(n) : []

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="mb-6 max-w-xs">
        <CalcField label="Number" value={value} onChange={setValue} placeholder="36" />
      </div>
      {valid && (
        <>
          <CalcResults cols={2}>
            <CalcResultCard label="Number of Factors" value={`${factors.length}`} />
            <CalcResultCard label="Prime?" value={isPrime(n) ? 'Yes' : 'No'} />
          </CalcResults>
          <div className="mt-6 bg-[#1a1a1a] border border-[#222] rounded-xl p-4">
            <p className="text-xs text-[#888888] mb-2">All Factors</p>
            <p className="text-sm text-[#f0f0f0] mono break-words">{factors.join(', ')}</p>
          </div>
        </>
      )}
    </CalcShell>
  )
}
