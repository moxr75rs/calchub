import { useState } from 'react'
import { Heart } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const scoreNames = (a: string, b: string) => {
  const combined = (a.trim() + b.trim()).toLowerCase().replace(/[^a-z]/g, '')
  if (!combined) return 0
  let hash = 0
  for (let i = 0; i < combined.length; i++) {
    hash = (hash * 31 + combined.charCodeAt(i)) % 10000
  }
  return hash % 101
}

export default function LoveCalculator({ calculator }: Props) {
  const [name1, setName1] = useState('')
  const [name2, setName2] = useState('')
  const [result, setResult] = useState<number | null>(null)

  const calculate = () => {
    if (!name1 || !name2) return
    setResult(scoreNames(name1, name2))
  }

  const message = (score: number) => {
    if (score >= 90) return 'A match made in the stars! 💫'
    if (score >= 70) return 'Great potential together! 💕'
    if (score >= 50) return 'There could be something here. 💛'
    if (score >= 30) return 'Might take some work. 🌱'
    return 'Better as friends, perhaps! 🤝'
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Heart className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Your Name</label>
            <input value={name1} onChange={(e) => setName1(e.target.value)} placeholder="Alex"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Their Name</label>
            <input value={name2} onChange={(e) => setName2(e.target.value)} placeholder="Jordan"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <button onClick={calculate} className="px-6 py-3 bg-[#4f46e5] text-white rounded-lg hover:bg-[#4338ca] transition-colors mb-6">
          Calculate Compatibility
        </button>

        {result !== null && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
            <p className="text-xs text-[#888888]">Compatibility Score</p>
            <p className="text-4xl font-light text-[#4f46e5]">{result}%</p>
            <p className="text-sm text-[#888888] mt-2">{message(result)}</p>
            <p className="text-xs text-[#666] mt-4">Just for fun — not a scientific measurement!</p>
          </div>
        )}
      </div>
    </div>
  )
}
