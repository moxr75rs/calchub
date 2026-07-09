import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

const isBinary = (s: string) => /^[01]+$/.test(s)

export default function BinaryCalculator({ calculator }: Props) {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [op, setOp] = useState('add')

  const valid = isBinary(num1) && isBinary(num2)
  const a = valid ? parseInt(num1, 2) : NaN
  const b = valid ? parseInt(num2, 2) : NaN

  const calc = () => {
    if (!valid) return null
    let result: number
    switch (op) {
      case 'add': result = a + b; break
      case 'subtract': result = a - b; break
      case 'multiply': result = a * b; break
      case 'divide': result = b !== 0 ? Math.trunc(a / b) : NaN; break
      case 'and': result = a & b; break
      case 'or': result = a | b; break
      case 'xor': result = a ^ b; break
      default: result = NaN
    }
    if (isNaN(result)) return null
    return { binary: result < 0 ? '-' + Math.abs(result).toString(2) : result.toString(2), decimal: result }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Binary Number 1" value={num1} onChange={setNum1} placeholder="1010" type="text" />
        <CalcField label="Operation" value={op} onChange={setOp} options={[
          { value: 'add', label: '+ Add' },
          { value: 'subtract', label: '- Subtract' },
          { value: 'multiply', label: '× Multiply' },
          { value: 'divide', label: '÷ Divide' },
          { value: 'and', label: 'AND' },
          { value: 'or', label: 'OR' },
          { value: 'xor', label: 'XOR' },
        ]} />
        <CalcField label="Binary Number 2" value={num2} onChange={setNum2} placeholder="0110" type="text" />
      </CalcGrid>
      {!valid && (num1 || num2) && <p className="text-sm text-red-400 mb-4">Please enter valid binary numbers (only 0s and 1s).</p>}
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Result (Binary)" value={res.binary} color="#7c3aed" />
          <CalcResultCard label="Result (Decimal)" value={`${res.decimal}`} />
        </CalcResults>
      )}
      {valid && (
        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Number 1 in Decimal</p>
            <p className="text-[#f0f0f0] mono">{a}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Number 2 in Decimal</p>
            <p className="text-[#f0f0f0] mono">{b}</p>
          </div>
        </div>
      )}
    </CalcShell>
  )
}
