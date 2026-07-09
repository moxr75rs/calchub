import { useState } from 'react'
import { MoveVertical } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function StairCalculator({ calculator }: Props) {
  const [totalRise, setTotalRise] = useState('108') // inches
  const [totalRun, setTotalRun] = useState('120')

  const rise = parseFloat(totalRise) || 0
  const run = parseFloat(totalRun) || 0

  const numSteps = Math.round(rise / 7.5) || 1
  const riserHeight = rise / numSteps
  const treadDepth = run / numSteps
  const angle = (Math.atan(rise / run) * 180) / Math.PI
  const stringerLength = Math.sqrt(rise * rise + run * run)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <MoveVertical className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Total Rise (in)</label>
            <input type="number" value={totalRise} onChange={(e) => setTotalRise(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Total Run (in)</label>
            <input type="number" value={totalRun} onChange={(e) => setTotalRun(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Number of Steps</p>
            <p className="text-xl font-light text-[#4f46e5]">{numSteps}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Riser Height</p>
            <p className="text-xl font-light text-[#f0f0f0]">{riserHeight.toFixed(2)}"</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Tread Depth</p>
            <p className="text-xl font-light text-[#f0f0f0]">{treadDepth.toFixed(2)}"</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Stair Angle</p>
            <p className="text-xl font-light text-[#7c3aed]">{angle.toFixed(1)}°</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Stringer Length</p>
            <p className="text-xl font-light text-[#7c3aed]">{stringerLength.toFixed(1)}"</p>
          </div>
        </div>
      </div>
    </div>
  )
}
