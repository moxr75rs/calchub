import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'
import { mean, median, modeOf, variance, stdDev, parseNums } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function StatisticsCalculator({ calculator }: Props) {
  const [input, setInput] = useState('')
  const data = parseNums(input)

  const res = data.length > 0 ? {
    count: data.length,
    sum: data.reduce((a, b) => a + b, 0),
    mean: mean(data),
    median: median(data),
    mode: modeOf(data),
    min: Math.min(...data),
    max: Math.max(...data),
    range: Math.max(...data) - Math.min(...data),
    variance: variance(data, true),
    sd: stdDev(data, true),
  } : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="mb-6">
        <label className="block text-sm text-[#888888] mb-2">Data set (comma or space separated)</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="4, 8, 15, 16, 23, 42"
          rows={3}
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
        />
      </div>
      {res && (
        <CalcResults cols={4}>
          <CalcResultCard label="Count" value={`${res.count}`} />
          <CalcResultCard label="Sum" value={fmt(res.sum)} />
          <CalcResultCard label="Mean" value={fmt(res.mean)} color="#7c3aed" />
          <CalcResultCard label="Median" value={fmt(res.median)} />
          <CalcResultCard label="Mode" value={res.mode.length ? res.mode.map((m) => fmt(m, 2)).join(', ') : 'None'} />
          <CalcResultCard label="Range" value={fmt(res.range)} />
          <CalcResultCard label="Min / Max" value={`${fmt(res.min)} / ${fmt(res.max)}`} />
          <CalcResultCard label="Variance" value={fmt(res.variance)} />
          <CalcResultCard label="Std. Deviation" value={fmt(res.sd)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
