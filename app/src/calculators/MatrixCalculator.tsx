import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcField, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

function MatrixInput({ label, values, onChange }: { label: string; values: string[]; onChange: (i: number, v: string) => void }) {
  return (
    <div>
      <p className="text-sm text-[#888888] mb-2">{label}</p>
      <div className="grid grid-cols-2 gap-2 w-40">
        {values.map((v, i) => (
          <input
            key={i}
            type="number"
            value={v}
            onChange={(e) => onChange(i, e.target.value)}
            className="w-full px-2 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-center text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none"
          />
        ))}
      </div>
    </div>
  )
}

function MatrixOutput({ values }: { values: number[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 w-40">
      {values.map((v, i) => (
        <div key={i} className="px-2 py-2 bg-[#4f46e5]/10 border border-[#4f46e5]/20 rounded-lg text-center text-[#4f46e5] font-medium">
          {fmt(v, 4)}
        </div>
      ))}
    </div>
  )
}

export default function MatrixCalculator({ calculator }: Props) {
  const [op, setOp] = useState('add')
  const [matA, setMatA] = useState(['1', '2', '3', '4'])
  const [matB, setMatB] = useState(['5', '6', '7', '8'])

  const nums = (m: string[]) => m.map((v) => parseFloat(v) || 0)
  const A = nums(matA)
  const B = nums(matB)

  const calc = () => {
    const [a1, a2, a3, a4] = A
    const [b1, b2, b3, b4] = B
    switch (op) {
      case 'add': return { matrix: [a1 + b1, a2 + b2, a3 + b3, a4 + b4] }
      case 'subtract': return { matrix: [a1 - b1, a2 - b2, a3 - b3, a4 - b4] }
      case 'multiply': return { matrix: [a1 * b1 + a2 * b3, a1 * b2 + a2 * b4, a3 * b1 + a4 * b3, a3 * b2 + a4 * b4] }
      case 'determinant': return { scalar: a1 * a4 - a2 * a3, label: 'Determinant of A' }
      case 'inverse': {
        const det = a1 * a4 - a2 * a3
        if (det === 0) return { error: 'Matrix A is singular (determinant = 0); no inverse exists.' }
        return { matrix: [a4 / det, -a2 / det, -a3 / det, a1 / det] }
      }
      default: return null
    }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="mb-6 max-w-xs">
        <CalcField label="Operation" value={op} onChange={setOp} options={[
          { value: 'add', label: 'A + B' },
          { value: 'subtract', label: 'A - B' },
          { value: 'multiply', label: 'A × B' },
          { value: 'determinant', label: 'Determinant of A' },
          { value: 'inverse', label: 'Inverse of A' },
        ]} />
      </div>
      <div className="flex flex-wrap gap-8 mb-6">
        <MatrixInput label="Matrix A" values={matA} onChange={(i, v) => setMatA((prev) => prev.map((x, idx) => (idx === i ? v : x)))} />
        {(op === 'add' || op === 'subtract' || op === 'multiply') && (
          <MatrixInput label="Matrix B" values={matB} onChange={(i, v) => setMatB((prev) => prev.map((x, idx) => (idx === i ? v : x)))} />
        )}
      </div>
      {res && 'error' in res && <p className="text-sm text-red-400">{res.error}</p>}
      {res && 'matrix' in res && (
        <div>
          <p className="text-sm text-[#888888] mb-2">Result</p>
          <MatrixOutput values={res.matrix} />
        </div>
      )}
      {res && 'scalar' in res && (
        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 max-w-xs text-center">
          <p className="text-xs text-[#888888]">{res.label}</p>
          <p className="text-xl font-light text-[#7c3aed]">{fmt(res.scalar, 4)}</p>
        </div>
      )}
    </CalcShell>
  )
}
