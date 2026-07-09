import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcResults, CalcResultCard } from '@/components/calc-ui'
import { gcdMany, parseNums } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function GCFCalculator({ calculator }: Props) {
  const [input, setInput] = useState('')
  const nums = parseNums(input).filter((n) => n > 0)
  const result = nums.length >= 2 ? gcdMany(nums) : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="mb-6">
        <label className="block text-sm text-[#888888] mb-2">Numbers (comma or space separated)</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="24, 36, 60"
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
        />
      </div>
      {result !== null && (
        <CalcResults cols={1}>
          <CalcResultCard label="Greatest Common Factor (GCD)" value={result.toLocaleString()} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
