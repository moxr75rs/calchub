import { useState, useMemo } from 'react'
import { RefreshCw, ArrowLeftRight } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const CATEGORIES: Record<string, Record<string, number>> = {
  Length: { Meters: 1, Kilometers: 1000, Centimeters: 0.01, Millimeters: 0.001, Miles: 1609.34, Yards: 0.9144, Feet: 0.3048, Inches: 0.0254 },
  Weight: { Kilograms: 1, Grams: 0.001, Milligrams: 0.000001, Pounds: 0.453592, Ounces: 0.0283495, 'Metric Tons': 1000 },
  Volume: { Liters: 1, Milliliters: 0.001, 'Cubic Meters': 1000, Gallons: 3.78541, Quarts: 0.946353, Pints: 0.473176, 'Fluid Ounces': 0.0295735 },
  Temperature: {}, // handled specially
}

const convertTemp = (value: number, from: string, to: string) => {
  let celsius: number
  if (from === 'Celsius') celsius = value
  else if (from === 'Fahrenheit') celsius = (value - 32) * (5 / 9)
  else celsius = value - 273.15
  if (to === 'Celsius') return celsius
  if (to === 'Fahrenheit') return celsius * (9 / 5) + 32
  return celsius + 273.15
}

export default function ConversionCalculator({ calculator }: Props) {
  const [category, setCategory] = useState('Length')
  const units = category === 'Temperature' ? ['Celsius', 'Fahrenheit', 'Kelvin'] : Object.keys(CATEGORIES[category])
  const [fromUnit, setFromUnit] = useState(units[0])
  const [toUnit, setToUnit] = useState(units[1] || units[0])
  const [value, setValue] = useState('1')

  const handleCategoryChange = (cat: string) => {
    setCategory(cat)
    const u = cat === 'Temperature' ? ['Celsius', 'Fahrenheit', 'Kelvin'] : Object.keys(CATEGORIES[cat])
    setFromUnit(u[0])
    setToUnit(u[1] || u[0])
  }

  const result = useMemo(() => {
    const v = parseFloat(value)
    if (isNaN(v)) return null
    if (category === 'Temperature') return convertTemp(v, fromUnit, toUnit)
    const factors = CATEGORIES[category]
    return (v * factors[fromUnit]) / factors[toUnit]
  }, [value, fromUnit, toUnit, category])

  const swap = () => {
    setFromUnit(toUnit)
    setToUnit(fromUnit)
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <RefreshCw className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm text-[#888888] mb-2">Category</label>
          <div className="flex gap-2 flex-wrap">
            {Object.keys(CATEGORIES).map((cat) => (
              <button key={cat} onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  category === cat ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-end mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">From</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)}
              className="w-full px-4 py-3 mb-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {units.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <button onClick={swap} className="p-3 rounded-lg bg-[#1a1a1a] border border-[#222] text-[#888888] hover:text-[#f0f0f0] self-center">
            <ArrowLeftRight className="w-4 h-4" />
          </button>
          <div>
            <label className="block text-sm text-[#888888] mb-2">To</label>
            <div className="w-full px-4 py-3 mb-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#4f46e5] text-lg">
              {result !== null ? result.toLocaleString(undefined, { maximumFractionDigits: 6 }) : '—'}
            </div>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              {units.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
