import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'
import { zTable } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function SampleSizeCalculator({ calculator }: Props) {
  const [confidence, setConfidence] = useState('95')
  const [marginError, setMarginError] = useState('5')
  const [proportion, setProportion] = useState('50')
  const [population, setPopulation] = useState('')

  const calc = () => {
    const z = zTable[confidence] || 1.96
    const e = parseFloat(marginError) / 100
    const p = parseFloat(proportion) / 100
    const N = parseFloat(population)
    if (!e || isNaN(p)) return null
    const n0 = (z * z * p * (1 - p)) / (e * e)
    if (N && N > 0) {
      const nAdjusted = n0 / (1 + (n0 - 1) / N)
      return { n0: Math.ceil(n0), nAdjusted: Math.ceil(nAdjusted) }
    }
    return { n0: Math.ceil(n0), nAdjusted: null }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Confidence Level" value={confidence} onChange={setConfidence} options={[
          { value: '90', label: '90%' },
          { value: '95', label: '95%' },
          { value: '98', label: '98%' },
          { value: '99', label: '99%' },
        ]} />
        <CalcField label="Margin of Error" value={marginError} onChange={setMarginError} placeholder="5" suffix="%" />
        <CalcField label="Population Proportion" value={proportion} onChange={setProportion} placeholder="50" suffix="%" />
        <CalcField label="Population Size (optional)" value={population} onChange={setPopulation} placeholder="Leave blank if unknown/large" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Required Sample Size" value={`${res.n0}`} color="#7c3aed" />
          {res.nAdjusted !== null && <CalcResultCard label="Adjusted for Population" value={`${res.nAdjusted}`} />}
        </CalcResults>
      )}
      <p className="text-xs text-[#666] mt-4">Uses n = z²·p·(1-p) / e² {res?.nAdjusted !== null ? ', adjusted with finite population correction.' : '.'}</p>
    </CalcShell>
  )
}
