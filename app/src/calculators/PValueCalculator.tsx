import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'
import { normalCDF } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function PValueCalculator({ calculator }: Props) {
  const [z, setZ] = useState('')
  const [tail, setTail] = useState('two')

  const Z = parseFloat(z)
  const valid = !isNaN(Z)

  const calc = () => {
    if (!valid) return null
    const upperTail = 1 - normalCDF(Z)
    const lowerTail = normalCDF(Z)
    if (tail === 'two') return 2 * Math.min(upperTail, lowerTail)
    if (tail === 'right') return upperTail
    return lowerTail
  }
  const p = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Test Statistic (z)" value={z} onChange={setZ} placeholder="1.96" />
        <CalcField label="Test Type" value={tail} onChange={setTail} options={[
          { value: 'two', label: 'Two-tailed' },
          { value: 'right', label: 'Right-tailed' },
          { value: 'left', label: 'Left-tailed' },
        ]} />
      </CalcGrid>
      {p !== null && (
        <CalcResults cols={2}>
          <CalcResultCard label="P-Value" value={fmt(p, 6)} color="#7c3aed" />
          <CalcResultCard label="Significant at α=0.05?" value={p < 0.05 ? 'Yes' : 'No'} />
        </CalcResults>
      )}
      <p className="text-xs text-[#666] mt-4">Calculates the p-value from a standard normal (z) distribution. For small-sample t-tests, this is an approximation.</p>
    </CalcShell>
  )
}
