import { useState } from 'react'
import { Dices } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function DiceRoller({ calculator }: Props) {
  const [numDice, setNumDice] = useState('2')
  const [sides, setSides] = useState('6')
  const [results, setResults] = useState<number[]>([])
  const [rolling, setRolling] = useState(false)

  const roll = () => {
    const n = Math.max(1, Math.min(50, parseInt(numDice) || 1))
    const s = Math.max(2, parseInt(sides) || 6)
    setRolling(true)
    setTimeout(() => {
      const rolls = Array.from({ length: n }, () => Math.floor(Math.random() * s) + 1)
      setResults(rolls)
      setRolling(false)
    }, 300)
  }

  const total = results.reduce((a, b) => a + b, 0)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Dices className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Number of Dice</label>
            <input type="number" value={numDice} onChange={(e) => setNumDice(e.target.value)} min="1" max="50"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Sides per Die</label>
            <select value={sides} onChange={(e) => setSides(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {[4, 6, 8, 10, 12, 20, 100].map((s) => (
                <option key={s} value={s}>D{s}</option>
              ))}
            </select>
          </div>
        </div>

        <button onClick={roll} disabled={rolling}
          className="px-6 py-3 bg-[#4f46e5] text-white rounded-lg hover:bg-[#4338ca] transition-colors disabled:opacity-50 mb-6">
          {rolling ? 'Rolling...' : 'Roll Dice'}
        </button>

        {results.length > 0 && (
          <>
            <div className="flex flex-wrap gap-3 mb-4">
              {results.map((r, i) => (
                <div key={i} className="w-14 h-14 flex items-center justify-center bg-[#1a1a1a] border border-[#222] rounded-xl text-xl font-medium text-[#f0f0f0]">
                  {r}
                </div>
              ))}
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center inline-block px-8">
              <p className="text-xs text-[#888888]">Total</p>
              <p className="text-2xl font-light text-[#4f46e5]">{total}</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
