import { useState } from 'react'
import { Flame } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function CalorieCalculator({ calculator }: Props) {
  const [gender, setGender] = useState<'male' | 'female'>('male')
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [activity, setActivity] = useState('1.2')
  const [goal, setGoal] = useState<'maintain' | 'lose' | 'gain'>('maintain')

  const calculate = () => {
    const a = parseFloat(age)
    const w = parseFloat(weight)
    const h = parseFloat(height)
    const act = parseFloat(activity)
    if (!a || !w || !h) return null

    // Mifflin-St Jeor Equation
    let bmr = 10 * w + 6.25 * h - 5 * a
    bmr += gender === 'male' ? 5 : -161

    const tdee = bmr * act

    let target = tdee
    if (goal === 'lose') target -= 500
    if (goal === 'gain') target += 500

    // Macros (40/30/30 split)
    const protein = (target * 0.30) / 4
    const carbs = (target * 0.40) / 4
    const fat = (target * 0.30) / 9

    return { bmr: Math.round(bmr), tdee: Math.round(tdee), target: Math.round(target), protein, carbs, fat }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Flame className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.formula}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Gender</label>
            <div className="flex gap-2">
              <button onClick={() => setGender('male')}
                className={`flex-1 px-4 py-3 text-sm rounded-lg transition-colors ${gender === 'male' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888]'}`}>
                Male
              </button>
              <button onClick={() => setGender('female')}
                className={`flex-1 px-4 py-3 text-sm rounded-lg transition-colors ${gender === 'female' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888]'}`}>
                Female
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Age (years)</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="30"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Weight (kg)</label>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Height (cm)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="175"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Activity Level</label>
            <select value={activity} onChange={(e) => setActivity(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="1.2">Sedentary (desk job)</option>
              <option value="1.375">Light Exercise (1-2x/week)</option>
              <option value="1.55">Moderate Exercise (3-5x/week)</option>
              <option value="1.725">Heavy Exercise (6-7x/week)</option>
              <option value="1.9">Athlete (2x/day)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Goal</label>
            <select value={goal} onChange={(e) => setGoal(e.target.value as typeof goal)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="maintain">Maintain Weight</option>
              <option value="lose">Lose Weight (-500 cal)</option>
              <option value="gain">Gain Weight (+500 cal)</option>
            </select>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">BMR</p>
                <p className="text-xl font-light text-[#f0f0f0]">{result.bmr}</p>
                <p className="text-[10px] text-[#888888]">cal/day</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">TDEE</p>
                <p className="text-xl font-light text-[#4f46e5]">{result.tdee}</p>
                <p className="text-[10px] text-[#888888]">cal/day</p>
              </div>
              <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
                <p className="text-xs text-[#888888]">Target</p>
                <p className="text-xl font-light text-emerald-400">{result.target}</p>
                <p className="text-[10px] text-[#888888]">cal/day</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Recommended Macros</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-3 text-center">
                  <p className="text-xs text-blue-400 mb-1">Protein</p>
                  <p className="text-lg font-light text-[#f0f0f0]">{result.protein.toFixed(0)}g</p>
                </div>
                <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-3 text-center">
                  <p className="text-xs text-amber-400 mb-1">Carbs</p>
                  <p className="text-lg font-light text-[#f0f0f0]">{result.carbs.toFixed(0)}g</p>
                </div>
                <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-3 text-center">
                  <p className="text-xs text-rose-400 mb-1">Fat</p>
                  <p className="text-lg font-light text-[#f0f0f0]">{result.fat.toFixed(0)}g</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
