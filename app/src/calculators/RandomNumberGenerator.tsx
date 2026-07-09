import { useState, useCallback } from 'react'
import { Shuffle, Copy, RefreshCw } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function RandomNumberGenerator({ calculator }: Props) {
  const [min, setMin] = useState('1')
  const [max, setMax] = useState('100')
  const [count, setCount] = useState('1')
  const [allowDuplicates, setAllowDuplicates] = useState(true)
  const [results, setResults] = useState<number[]>([])
  const [history, setHistory] = useState<number[][]>([])

  const generate = useCallback(() => {
    const mn = parseInt(min) || 1
    const mx = parseInt(max) || 100
    const cnt = parseInt(count) || 1
    const actualMin = Math.min(mn, mx)
    const actualMax = Math.max(mn, mx)

    if (cnt > 1000) return

    const nums: number[] = []
    if (!allowDuplicates && cnt > (actualMax - actualMin + 1)) return

    while (nums.length < cnt) {
      const n = Math.floor(Math.random() * (actualMax - actualMin + 1)) + actualMin
      if (!allowDuplicates && nums.includes(n)) continue
      nums.push(n)
    }

    setResults(nums)
    setHistory((prev) => [nums, ...prev].slice(0, 10))
  }, [min, max, count, allowDuplicates])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(results.join(', '))
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Shuffle className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Min</label>
            <input type="number" value={min} onChange={(e) => setMin(e.target.value)} placeholder="1"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Max</label>
            <input type="number" value={max} onChange={(e) => setMax(e.target.value)} placeholder="100"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Count</label>
            <input type="number" value={count} onChange={(e) => setCount(e.target.value)} placeholder="1" min="1" max="1000"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <label className="flex items-center gap-2 text-sm text-[#888888] cursor-pointer">
            <input type="checkbox" checked={allowDuplicates} onChange={(e) => setAllowDuplicates(e.target.checked)}
              className="w-4 h-4 rounded border-[#444] bg-[#1a1a1a] text-[#4f46e5] accent-[#4f46e5]" />
            Allow Duplicates
          </label>
        </div>

        <div className="flex gap-3 mb-6">
          <button onClick={generate}
            className="flex items-center gap-2 px-6 py-3 bg-[#4f46e5] text-white text-sm font-medium rounded-lg hover:bg-[#4338ca] transition-colors">
            <RefreshCw className="w-4 h-4" />
            Generate
          </button>
          {results.length > 0 && (
            <button onClick={copyToClipboard}
              className="flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] text-[#f0f0f0] text-sm font-medium rounded-lg border border-[#222] hover:border-[#444444] transition-colors">
              <Copy className="w-4 h-4" />
              Copy
            </button>
          )}
        </div>

        {results.length > 0 && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6">
            <div className="flex flex-wrap gap-3">
              {results.map((n, i) => (
                <span key={i} className="mono inline-flex items-center justify-center w-16 h-12 bg-[#111111] border border-[#222] rounded-lg text-lg text-[#4f46e5] font-medium">
                  {n}
                </span>
              ))}
            </div>
          </div>
        )}

        {history.length > 1 && (
          <div className="mt-6">
            <h3 className="text-sm font-medium text-[#888888] mb-3">History</h3>
            <div className="space-y-2">
              {history.slice(1).map((h, i) => (
                <div key={i} className="text-sm text-[#666] mono bg-[#1a1a1a] p-2 rounded-lg">
                  {h.slice(0, 20).join(', ')}{h.length > 20 ? `... (${h.length - 20} more)` : ''}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
