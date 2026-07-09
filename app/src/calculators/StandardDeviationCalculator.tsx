import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'
import { mean, variance, stdDev, parseNums } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function StandardDeviationCalculator({ calculator }: Props) {
  const [input, setInput] = useState('')
  const [type, setType] = useState<'sample' | 'population'>('sample')

  const data = parseNums(input)
  const res = data.length > 0 ? {
    mean: mean(data),
    variance: variance(data, type === 'sample'),
    sd: stdDev(data, type === 'sample'),
    count: data.length,
    sum: data.reduce((a, b) => a + b, 0),
  } : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="mb-6">
        <label className="block text-sm text-[#888888] mb-2">Data set (comma or space separated)</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="10, 12, 23, 23, 16, 23, 21, 16"
          rows={3}
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
        />
      </div>
      <div className="flex gap-2 mb-6">
        {(['sample', 'population'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
              type === t ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {res && (
        <CalcResults cols={4}>
          <CalcResultCard label="Count" value={`${res.count}`} />
          <CalcResultCard label="Sum" value={fmt(res.sum)} />
          <CalcResultCard label="Mean" value={fmt(res.mean)} />
          <CalcResultCard label="Variance" value={fmt(res.variance)} />
          <CalcResultCard label="Standard Deviation" value={fmt(res.sd)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
