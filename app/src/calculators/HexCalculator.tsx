import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

const isHex = (s: string) => /^[0-9a-fA-F]+$/.test(s)

export default function HexCalculator({ calculator }: Props) {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [op, setOp] = useState('add')

  const valid = isHex(num1) && isHex(num2)
  const a = valid ? parseInt(num1, 16) : NaN
  const b = valid ? parseInt(num2, 16) : NaN

  const calc = () => {
    if (!valid) return null
    let result: number
    switch (op) {
      case 'add': result = a + b; break
      case 'subtract': result = a - b; break
      case 'multiply': result = a * b; break
      case 'divide': result = b !== 0 ? Math.trunc(a / b) : NaN; break
      default: result = NaN
    }
    if (isNaN(result)) return null
    return { hex: (result < 0 ? '-' : '') + Math.abs(result).toString(16).toUpperCase(), decimal: result, binary: (result < 0 ? '-' : '') + Math.abs(result).toString(2) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Hex Number 1" value={num1} onChange={setNum1} placeholder="1A" type="text" />
        <CalcField label="Operation" value={op} onChange={setOp} options={[
          { value: 'add', label: '+ Add' },
          { value: 'subtract', label: '- Subtract' },
          { value: 'multiply', label: '× Multiply' },
          { value: 'divide', label: '÷ Divide' },
        ]} />
        <CalcField label="Hex Number 2" value={num2} onChange={setNum2} placeholder="2F" type="text" />
      </CalcGrid>
      {!valid && (num1 || num2) && <p className="text-sm text-red-400 mb-4">Please enter valid hexadecimal numbers (0-9, A-F).</p>}
      {res && (
        <CalcResults cols={3}>
          <CalcResultCard label="Result (Hex)" value={res.hex} color="#7c3aed" />
          <CalcResultCard label="Result (Decimal)" value={`${res.decimal}`} />
          <CalcResultCard label="Result (Binary)" value={res.binary} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
