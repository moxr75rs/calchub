import { useState } from 'react'
import { Flag, Plus, Trash2 } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }
interface Round { id: number; score: string; rating: string; slope: string }

export default function GolfHandicapCalculator({ calculator }: Props) {
  const [rounds, setRounds] = useState<Round[]>([
    { id: 1, score: '92', rating: '71.5', slope: '128' },
    { id: 2, score: '89', rating: '71.5', slope: '128' },
  ])

  const addRound = () => setRounds([...rounds, { id: Date.now(), score: '', rating: '', slope: '113' }])
  const removeRound = (id: number) => setRounds(rounds.filter((r) => r.id !== id))
  const updateRound = (id: number, field: keyof Round, value: string) =>
    setRounds(rounds.map((r) => (r.id === id ? { ...r, [field]: value } : r)))

  const differentials = rounds
    .map((r) => {
      const score = parseFloat(r.score)
      const rating = parseFloat(r.rating)
      const slope = parseFloat(r.slope)
      if (!score || !rating || !slope) return null
      return ((score - rating) * 113) / slope
    })
    .filter((d): d is number => d !== null)

  const bestCount = differentials.length >= 20 ? 8 : differentials.length >= 5 ? Math.ceil(differentials.length * 0.4) : differentials.length
  const best = [...differentials].sort((a, b) => a - b).slice(0, bestCount)
  const handicapIndex = best.length > 0 ? (best.reduce((a, b) => a + b, 0) / best.length) * 0.96 : null

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Flag className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          {rounds.map((r) => (
            <div key={r.id} className="grid grid-cols-12 gap-2 items-center">
              <input type="number" value={r.score} onChange={(e) => updateRound(r.id, 'score', e.target.value)} placeholder="Score"
                className="col-span-3 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={r.rating} onChange={(e) => updateRound(r.id, 'rating', e.target.value)} placeholder="Course Rating"
                className="col-span-4 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={r.slope} onChange={(e) => updateRound(r.id, 'slope', e.target.value)} placeholder="Slope Rating"
                className="col-span-4 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <button onClick={() => removeRound(r.id)} className="col-span-1 flex justify-center text-[#888888] hover:text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <button onClick={addRound} className="flex items-center gap-2 text-sm text-[#4f46e5] hover:underline mb-6">
          <Plus className="w-4 h-4" /> Add Round
        </button>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">Handicap Index</p>
          <p className="text-3xl font-light text-[#4f46e5]">{handicapIndex !== null ? handicapIndex.toFixed(1) : '—'}</p>
        </div>
        <p className="text-xs text-[#666] mt-4">Uses the World Handicap System differential formula. Add more rounds for a more accurate index.</p>
      </div>
    </div>
  )
}
