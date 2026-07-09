import { useState } from 'react'
import { Atom } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const ATOMIC_WEIGHTS: Record<string, number> = {
  H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998, Ne: 20.180,
  Na: 22.990, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, K: 39.098, Ar: 39.948,
  Ca: 40.078, Fe: 55.845, Cu: 63.546, Zn: 65.38, Br: 79.904, Ag: 107.87, I: 126.90, Au: 196.97, Pb: 207.2, Hg: 200.59, N2: 28.02,
}

const parseFormula = (formula: string) => {
  const regex = /([A-Z][a-z]?)(\d*)/g
  let match
  let total = 0
  const breakdown: { element: string; count: number; weight: number }[] = []
  let valid = true
  let matchedLength = 0
  while ((match = regex.exec(formula)) !== null) {
    const [full, el, countStr] = match
    if (!full) continue
    matchedLength += full.length
    const count = countStr ? parseInt(countStr) : 1
    const weight = ATOMIC_WEIGHTS[el]
    if (weight === undefined) { valid = false; continue }
    total += weight * count
    breakdown.push({ element: el, count, weight: weight * count })
  }
  if (matchedLength !== formula.length) valid = false
  return { total, breakdown, valid }
}

export default function MolecularWeightCalculator({ calculator }: Props) {
  const [formula, setFormula] = useState('H2O')
  const { total, breakdown, valid } = parseFormula(formula.replace(/\s/g, ''))

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Atom className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-6 max-w-sm">
          <label className="block text-sm text-[#888888] mb-2">Chemical Formula (e.g. H2O, C6H12O6, NaCl)</label>
          <input value={formula} onChange={(e) => setFormula(e.target.value)}
            className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] mono focus:border-[#4f46e5] focus:outline-none" />
        </div>

        {valid && breakdown.length > 0 ? (
          <>
            <div className="space-y-2 mb-6">
              {breakdown.map((b, i) => (
                <div key={i} className="flex justify-between text-sm text-[#888888] px-2">
                  <span>{b.element} × {b.count}</span>
                  <span className="text-[#f0f0f0]">{b.weight.toFixed(3)} g/mol</span>
                </div>
              ))}
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
              <p className="text-xs text-[#888888]">Molecular Weight</p>
              <p className="text-3xl font-light text-[#4f46e5]">{total.toFixed(3)} g/mol</p>
            </div>
          </>
        ) : (
          <p className="text-sm text-red-400">Enter a valid formula using standard element symbols (e.g. C, H, O, Na, Cl).</p>
        )}
      </div>
    </div>
  )
}
