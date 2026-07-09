import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function BasicCalculator({ calculator }: Props) {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [op, setOp] = useState('add')

  const A = parseFloat(num1), B = parseFloat(num2)
  const valid = !isNaN(A) && !isNaN(B)

  const calc = () => {
    if (!valid) return null
    switch (op) {
      case 'add': return A + B
      case 'subtract': return A - B
      case 'multiply': return A * B
      case 'divide': return B !== 0 ? A / B : null
      default: return null
    }
  }
  const result = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Number 1" value={num1} onChange={setNum1} placeholder="12" />
        <CalcField label="Operation" value={op} onChange={setOp} options={[
          { value: 'add', label: '+ Add' },
          { value: 'subtract', label: '- Subtract' },
          { value: 'multiply', label: '× Multiply' },
          { value: 'divide', label: '÷ Divide' },
        ]} />
        <CalcField label="Number 2" value={num2} onChange={setNum2} placeholder="8" />
      </CalcGrid>
      {op === 'divide' && B === 0 && num2 !== '' && <p className="text-sm text-red-400 mb-4">Cannot divide by zero.</p>}
      {result !== null && (
        <CalcResults cols={1}>
          <CalcResultCard label="Result" value={fmt(result, 6).replace(/\.?0+$/, '')} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
