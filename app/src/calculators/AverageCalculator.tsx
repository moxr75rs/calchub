import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'
import { mean, median, modeOf, parseNums } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function AverageCalculator({ calculator }: Props) {
  const [input, setInput] = useState('')
  const data = parseNums(input)

  const res = data.length > 0 ? {
    mean: mean(data),
    median: median(data),
    mode: modeOf(data),
    count: data.length,
    sum: data.reduce((a, b) => a + b, 0),
  } : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="mb-6">
        <label className="block text-sm text-[#888888] mb-2">Numbers (comma or space separated)</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="85, 90, 78, 92, 88"
          rows={3}
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
        />
      </div>
      {res && (
        <CalcResults cols={4}>
          <CalcResultCard label="Average (Mean)" value={fmt(res.mean)} color="#7c3aed" />
          <CalcResultCard label="Median" value={fmt(res.median)} />
          <CalcResultCard label="Mode" value={res.mode.length ? res.mode.map((m) => fmt(m, 2)).join(', ') : 'None'} />
          <CalcResultCard label="Count / Sum" value={`${res.count} / ${fmt(res.sum)}`} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
