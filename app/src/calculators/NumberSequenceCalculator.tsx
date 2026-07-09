import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function NumberSequenceCalculator({ calculator }: Props) {
  const [type, setType] = useState<'arithmetic' | 'geometric'>('arithmetic')
  const [a1, setA1] = useState('')
  const [d, setD] = useState('')
  const [n, setN] = useState('')

  const A1 = parseFloat(a1)
  const D = parseFloat(d)
  const N = parseInt(n)

  const calc = () => {
    if (isNaN(A1) || isNaN(D) || !N || N < 1) return null
    const terms: number[] = []
    for (let i = 0; i < Math.min(N, 25); i++) {
      terms.push(type === 'arithmetic' ? A1 + i * D : A1 * Math.pow(D, i))
    }
    const nthTerm = type === 'arithmetic' ? A1 + (N - 1) * D : A1 * Math.pow(D, N - 1)
    const sum = type === 'arithmetic'
      ? (N / 2) * (2 * A1 + (N - 1) * D)
      : D === 1 ? A1 * N : A1 * (1 - Math.pow(D, N)) / (1 - D)
    return { terms, nthTerm, sum }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Sequence Type" value={type} onChange={(v) => setType(v as 'arithmetic' | 'geometric')} options={[{ value: 'arithmetic', label: 'Arithmetic' }, { value: 'geometric', label: 'Geometric' }]} />
        <CalcField label="First term (a₁)" value={a1} onChange={setA1} placeholder="2" />
        <CalcField label={type === 'arithmetic' ? 'Common difference (d)' : 'Common ratio (r)'} value={d} onChange={setD} placeholder={type === 'arithmetic' ? '3' : '2'} />
        <CalcField label="Number of terms (n)" value={n} onChange={setN} placeholder="10" />
      </CalcGrid>
      {res && (
        <>
          <CalcResults cols={2}>
            <CalcResultCard label={`nth term (a${N})`} value={fmt(res.nthTerm, 4)} color="#7c3aed" />
            <CalcResultCard label={`Sum of first ${N} terms`} value={fmt(res.sum, 4)} color="#7c3aed" />
          </CalcResults>
          <div className="mt-6 bg-[#1a1a1a] border border-[#222] rounded-xl p-4">
            <p className="text-xs text-[#888888] mb-2">Terms {N > 25 ? '(first 25 shown)' : ''}</p>
            <p className="text-sm text-[#f0f0f0] mono break-words">{res.terms.map((t) => fmt(t, 2)).join(', ')}{N > 25 ? ', ...' : ''}</p>
          </div>
        </>
      )}
    </CalcShell>
  )
}
