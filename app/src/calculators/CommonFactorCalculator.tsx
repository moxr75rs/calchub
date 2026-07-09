import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcResults, CalcResultCard } from '@/components/calc-ui'
import { factorsOf, gcdMany, parseNums } from '@/lib/mathHelpers'

interface Props { calculator: CalculatorType }

export default function CommonFactorCalculator({ calculator }: Props) {
  const [input, setInput] = useState('')
  const nums = parseNums(input).filter((n) => n > 0)

  const common = nums.length >= 2
    ? nums.map((n) => factorsOf(n)).reduce((a, b) => a.filter((x) => b.includes(x)))
    : []
  const gcf = nums.length >= 2 ? gcdMany(nums) : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="mb-6">
        <label className="block text-sm text-[#888888] mb-2">Numbers (comma or space separated)</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="12, 18, 24"
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
        />
      </div>
      {gcf !== null && (
        <>
          <CalcResults cols={1}>
            <CalcResultCard label="Greatest Common Factor" value={`${gcf}`} color="#7c3aed" />
          </CalcResults>
          <div className="mt-6 bg-[#1a1a1a] border border-[#222] rounded-xl p-4">
            <p className="text-xs text-[#888888] mb-2">All Common Factors</p>
            <p className="text-sm text-[#f0f0f0] mono">{common.join(', ')}</p>
          </div>
        </>
      )}
    </CalcShell>
  )
}
