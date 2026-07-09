import { useState } from 'react'
import { Calculator } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props {
  calculator: CalculatorType
}

export default function BMICalculator({ calculator }: Props) {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric')

  const calculateBMI = () => {
    const h = parseFloat(height)
    const w = parseFloat(weight)
    if (!h || !w) return null

    if (unit === 'metric') {
      return w / ((h / 100) ** 2)
    } else {
      return (w / (h ** 2)) * 703
    }
  }

  const bmi = calculateBMI()

  const getCategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-400', bg: 'bg-blue-500/10' }
    if (bmi < 25) return { label: 'Normal Weight', color: 'text-green-400', bg: 'bg-green-500/10' }
    if (bmi < 30) return { label: 'Overweight', color: 'text-yellow-400', bg: 'bg-yellow-500/10' }
    return { label: 'Obese', color: 'text-red-400', bg: 'bg-red-500/10' }
  }

  const category = bmi ? getCategory(bmi) : null

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Calculator className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.formula}</p>
          </div>
        </div>

        {/* Unit Toggle */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setUnit('metric')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${
              unit === 'metric' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
            }`}
          >
            Metric (kg, cm)
          </button>
          <button
            onClick={() => setUnit('imperial')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${
              unit === 'imperial' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
            }`}
          >
            Imperial (lb, in)
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">
              Height ({unit === 'metric' ? 'cm' : 'inches'})
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder={unit === 'metric' ? '175' : '69'}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">
              Weight ({unit === 'metric' ? 'kg' : 'lbs'})
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={unit === 'metric' ? '70' : '154'}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Result */}
        {bmi && category && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
            <p className="text-sm text-[#888888] mb-2">Your BMI</p>
            <p className="text-4xl font-light text-[#f0f0f0] mb-2">{bmi.toFixed(1)}</p>
            <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium ${category.color} ${category.bg}`}>
              {category.label}
            </span>
          </div>
        )}
      </div>

      {/* BMI Scale */}
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6">
        <h3 className="text-sm font-medium text-[#f0f0f0] mb-4">BMI Categories</h3>
        <div className="space-y-2">
          {[
            { range: '< 18.5', label: 'Underweight', color: 'bg-blue-500' },
            { range: '18.5 - 24.9', label: 'Normal', color: 'bg-green-500' },
            { range: '25 - 29.9', label: 'Overweight', color: 'bg-yellow-500' },
            { range: '≥ 30', label: 'Obese', color: 'bg-red-500' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${item.color}`} />
              <span className="text-sm text-[#888888] w-24">{item.range}</span>
              <span className="text-sm text-[#f0f0f0]">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
