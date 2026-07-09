import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function DistanceCalculator({ calculator }: Props) {
  const [dims, setDims] = useState<'2d' | '3d'>('2d')
  const [x1, setX1] = useState('')
  const [y1, setY1] = useState('')
  const [z1, setZ1] = useState('')
  const [x2, setX2] = useState('')
  const [y2, setY2] = useState('')
  const [z2, setZ2] = useState('')

  const X1 = parseFloat(x1), Y1 = parseFloat(y1), X2 = parseFloat(x2), Y2 = parseFloat(y2)
  const Z1 = dims === '3d' ? parseFloat(z1) || 0 : 0
  const Z2 = dims === '3d' ? parseFloat(z2) || 0 : 0
  const valid = !isNaN(X1) && !isNaN(Y1) && !isNaN(X2) && !isNaN(Y2)
  const distance = valid ? Math.sqrt((X2 - X1) ** 2 + (Y2 - Y1) ** 2 + (Z2 - Z1) ** 2) : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <div className="flex gap-2 mb-6">
        {(['2d', '3d'] as const).map((d) => (
          <button key={d} onClick={() => setDims(d)}
            className={`px-4 py-2 rounded-lg text-sm uppercase transition-colors ${dims === d ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'}`}>
            {d}
          </button>
        ))}
      </div>
      <CalcGrid cols={dims === '3d' ? 3 : 2}>
        <CalcField label="x₁" value={x1} onChange={setX1} placeholder="1" />
        <CalcField label="y₁" value={y1} onChange={setY1} placeholder="2" />
        {dims === '3d' && <CalcField label="z₁" value={z1} onChange={setZ1} placeholder="3" />}
        <CalcField label="x₂" value={x2} onChange={setX2} placeholder="4" />
        <CalcField label="y₂" value={y2} onChange={setY2} placeholder="6" />
        {dims === '3d' && <CalcField label="z₂" value={z2} onChange={setZ2} placeholder="8" />}
      </CalcGrid>
      {distance !== null && (
        <CalcResults cols={1}>
          <CalcResultCard label="Distance" value={fmt(distance, 4)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
