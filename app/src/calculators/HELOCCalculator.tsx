import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function HELOCCalculator({ calculator }: Props) {
  const [homeValue, setHomeValue] = useState('')
  const [owed, setOwed] = useState('')
  const [rate, setRate] = useState('')
  const [drawAmount, setDrawAmount] = useState('')

  const calc = () => {
    const V = parseFloat(homeValue), O = parseFloat(owed) || 0, r = parseFloat(rate) / 100, D = parseFloat(drawAmount)
    if (!V || !r) return null
    const availableCredit = Math.max(0, V * 0.85 - O)
    const monthlyInterestOnly = D ? (D * r) / 12 : null
    return { availableCredit, monthlyInterestOnly }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Home Value" value={homeValue} onChange={setHomeValue} placeholder="400000" suffix="$" />
        <CalcField label="Mortgage Balance" value={owed} onChange={setOwed} placeholder="200000" suffix="$" />
        <CalcField label="HELOC Rate" value={rate} onChange={setRate} placeholder="9" suffix="%" step="0.01" />
        <CalcField label="Amount to Draw" value={drawAmount} onChange={setDrawAmount} placeholder="30000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Available Credit Line" value={fmtMoney(res.availableCredit)} />
          {res.monthlyInterestOnly !== null && (
            <CalcResultCard label="Est. Interest-Only Payment" value={fmtMoney(res.monthlyInterestOnly)} color="#7c3aed" />
          )}
        </CalcResults>
      )}
    </CalcShell>
  )
}
