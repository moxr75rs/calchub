import { useState } from 'react'
import { GraduationCap, Plus, Trash2 } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }
interface Item { id: number; name: string; score: string; weight: string }

export default function GradeCalculator({ calculator }: Props) {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: 'Homework', score: '90', weight: '20' },
    { id: 2, name: 'Midterm', score: '85', weight: '30' },
    { id: 3, name: 'Final', score: '80', weight: '50' },
  ])

  const addItem = () => setItems([...items, { id: Date.now(), name: '', score: '', weight: '' }])
  const removeItem = (id: number) => setItems(items.filter((i) => i.id !== id))
  const updateItem = (id: number, field: keyof Item, value: string) =>
    setItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)))

  const totalWeight = items.reduce((sum, i) => sum + (parseFloat(i.weight) || 0), 0)
  const weightedScore = items.reduce((sum, i) => sum + (parseFloat(i.score) || 0) * (parseFloat(i.weight) || 0), 0)
  const finalGrade = totalWeight > 0 ? weightedScore / totalWeight : 0

  const letterGrade = (g: number) => {
    if (g >= 90) return 'A'
    if (g >= 80) return 'B'
    if (g >= 70) return 'C'
    if (g >= 60) return 'D'
    return 'F'
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <GraduationCap className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
              <input value={item.name} onChange={(e) => updateItem(item.id, 'name', e.target.value)} placeholder="Assignment"
                className="col-span-5 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={item.score} onChange={(e) => updateItem(item.id, 'score', e.target.value)} placeholder="Score %"
                className="col-span-3 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={item.weight} onChange={(e) => updateItem(item.id, 'weight', e.target.value)} placeholder="Weight %"
                className="col-span-3 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <button onClick={() => removeItem(item.id)} className="col-span-1 flex justify-center text-[#888888] hover:text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <button onClick={addItem} className="flex items-center gap-2 text-sm text-[#4f46e5] hover:underline mb-6">
          <Plus className="w-4 h-4" /> Add Assignment
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total Weight</p>
            <p className="text-xl font-light text-[#f0f0f0]">{totalWeight.toFixed(0)}%</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Final Grade</p>
            <p className="text-xl font-light text-[#4f46e5]">{finalGrade.toFixed(2)}%</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Letter Grade</p>
            <p className="text-xl font-light text-[#7c3aed]">{letterGrade(finalGrade)}</p>
          </div>
        </div>
        {totalWeight !== 100 && (
          <p className="text-xs text-yellow-500 mt-4">Note: weights currently total {totalWeight.toFixed(0)}%, not 100%.</p>
        )}
      </div>
    </div>
  )
}
