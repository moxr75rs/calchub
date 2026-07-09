import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

const isBigInt = (s: string) => /^-?\d+$/.test(s.trim())

export default function BigNumberCalculator({ calculator }: Props) {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [op, setOp] = useState('add')

  const valid = isBigInt(num1) && (op === 'power' || isBigInt(num2))

  const calc = () => {
    if (!valid) return null
    try {
      const a = BigInt(num1.trim())
      let result: bigint
      switch (op) {
        case 'add': result = a + BigInt(num2.trim()); break
        case 'subtract': result = a - BigInt(num2.trim()); break
        case 'multiply': result = a * BigInt(num2.trim()); break
        case 'divide': {
          const b = BigInt(num2.trim())
          if (b === 0n) return null
          result = a / b
          break
        }
        case 'power': {
          const e = parseInt(num2.trim())
          if (isNaN(e) || e < 0) return null
          result = a ** BigInt(e)
          break
        }
        default: return null
      }
      return result.toString()
    } catch {
      return null
    }
  }
  const result = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Number 1" value={num1} onChange={setNum1} placeholder="123456789012345678901234567890" type="text" />
        <CalcField label="Operation" value={op} onChange={setOp} options={[
          { value: 'add', label: '+ Add' },
          { value: 'subtract', label: '- Subtract' },
          { value: 'multiply', label: '× Multiply' },
          { value: 'divide', label: '÷ Divide (integer)' },
          { value: 'power', label: '^ Power' },
        ]} />
        <CalcField label={op === 'power' ? 'Exponent' : 'Number 2'} value={num2} onChange={setNum2} placeholder={op === 'power' ? '5' : '987654321098765432109876543210'} type="text" />
      </CalcGrid>
      {(num1 || num2) && !valid && <p className="text-sm text-red-400 mb-4">Please enter valid whole numbers.</p>}
      {result !== null && (
        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4">
          <p className="text-xs text-[#888888] mb-2">Result</p>
          <p className="text-lg text-[#f0f0f0] mono break-all">{result}</p>
        </div>
      )}
      {result === null && valid && <CalcResults cols={1}><CalcResultCard label="Result" value="Invalid operation" /></CalcResults>}
    </CalcShell>
  )
}
