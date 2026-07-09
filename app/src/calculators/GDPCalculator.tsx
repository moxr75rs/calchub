import { useState } from 'react'
import { TrendingUp } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function GDPCalculator({ calculator }: Props) {
  const [consumption, setConsumption] = useState('12000')
  const [investment, setInvestment] = useState('3000')
  const [government, setGovernment] = useState('4000')
  const [exports, setExports] = useState('2000')
  const [imports, setImports] = useState('2500')

  const c = parseFloat(consumption) || 0
  const i = parseFloat(investment) || 0
  const g = parseFloat(government) || 0
  const x = parseFloat(exports) || 0
  const m = parseFloat(imports) || 0
  const netExports = x - m
  const gdp = c + i + g + netExports

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <TrendingUp className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Consumption (C)</label>
            <input type="number" value={consumption} onChange={(e) => setConsumption(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Investment (I)</label>
            <input type="number" value={investment} onChange={(e) => setInvestment(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Gov't Spending (G)</label>
            <input type="number" value={government} onChange={(e) => setGovernment(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Exports (X)</label>
            <input type="number" value={exports} onChange={(e) => setExports(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Imports (M)</label>
            <input type="number" value={imports} onChange={(e) => setImports(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Net Exports (X - M)</p>
            <p className="text-xl font-light text-[#f0f0f0]">${netExports.toLocaleString()}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">GDP = C + I + G + (X-M)</p>
            <p className="text-xl font-light text-[#4f46e5]">${gdp.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
