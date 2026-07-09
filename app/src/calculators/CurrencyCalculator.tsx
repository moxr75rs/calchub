import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CurrencyCalculator({ calculator }: Props) {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')

  const calc = () => {
    const A = parseFloat(amount), r = parseFloat(rate)
    if (!A || !r) return null
    return { converted: A * r }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Amount" value={amount} onChange={setAmount} placeholder="100" />
        <CalcField label="Exchange Rate" value={rate} onChange={setRate} placeholder="3.75" step="0.0001" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Converted Amount" value={fmt(res.converted)} color="#7c3aed" />
        </CalcResults>
      )}
      <p className="text-xs text-[#666] mt-4">Enter the current exchange rate manually — live rates aren't fetched automatically.</p>
    </CalcShell>
  )
}
