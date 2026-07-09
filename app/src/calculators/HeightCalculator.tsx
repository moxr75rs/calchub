import { useState } from 'react'
import { Ruler } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function HeightCalculator({ calculator }: Props) {
  const [cm, setCm] = useState('170')
  const [fatherIn, setFatherIn] = useState('70')
  const [motherIn, setMotherIn] = useState('64')
  const [childSex, setChildSex] = useState<'boy' | 'girl'>('boy')

  const cmVal = parseFloat(cm) || 0
  const totalInches = cmVal / 2.54
  const feet = Math.floor(totalInches / 12)
  const inches = Math.round(totalInches - feet * 12)

  const fIn = parseFloat(fatherIn) || 0
  const mIn = parseFloat(motherIn) || 0
  const predicted = childSex === 'boy' ? (fIn + mIn + 5) / 2 : (fIn + mIn - 5) / 2
  const predFeet = Math.floor(predicted / 12)
  const predInches = Math.round(predicted - predFeet * 12)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Ruler className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Unit Conversion</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Height (cm)</label>
            <input type="number" value={cm} onChange={(e) => setCm(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center flex flex-col justify-center">
            <p className="text-xs text-[#888888]">In Feet / Inches</p>
            <p className="text-xl font-light text-[#4f46e5]">{feet}' {inches}"</p>
          </div>
        </div>

        <hr className="border-[#1a1a1a] my-6" />

        <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Child Height Prediction</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Father's Height (in)</label>
            <input type="number" value={fatherIn} onChange={(e) => setFatherIn(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Mother's Height (in)</label>
            <input type="number" value={motherIn} onChange={(e) => setMotherIn(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Child's Sex</label>
            <select value={childSex} onChange={(e) => setChildSex(e.target.value as 'boy' | 'girl')}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="boy">Boy</option>
              <option value="girl">Girl</option>
            </select>
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
          <p className="text-xs text-[#888888]">Predicted Adult Height</p>
          <p className="text-xl font-light text-[#7c3aed]">{predFeet}' {predInches}" ({predicted.toFixed(1)} in)</p>
          <p className="text-xs text-[#666] mt-1">Estimate only — actual height depends on many factors.</p>
        </div>
      </div>
    </div>
  )
}
