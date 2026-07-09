import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CanadianMortgageCalculator({ calculator }: Props) {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('25')

  const calc = () => {
    const P = parseFloat(amount), nominal = parseFloat(rate) / 100, n = parseFloat(years) * 12
    if (!P || !nominal || !n) return null
    // Canadian mortgages compound semi-annually
    const effectiveAnnual = Math.pow(1 + nominal / 2, 2) - 1
    const r = Math.pow(1 + effectiveAnnual, 1 / 12) - 1
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { monthly, total: monthly * n, interest: monthly * n - P }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Mortgage Amount" value={amount} onChange={setAmount} placeholder="400000" suffix="C$" />
        <CalcField label="Interest Rate (Nominal)" value={rate} onChange={setRate} placeholder="5.2" suffix="%" step="0.01" />
        <CalcField label="Amortization" value={years} onChange={setYears} placeholder="25" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Monthly Payment" value={fmtMoney(res.monthly, 'C$')} />
          <CalcResultCard label="Total Payment" value={fmtMoney(res.total, 'C$')} />
          <CalcResultCard label="Total Interest" value={fmtMoney(res.interest, 'C$')} color="#7c3aed" />
        </CalcResults>
      )}
      <p className="text-xs text-[#666] mt-4">Uses semi-annual compounding as required for Canadian mortgages.</p>
    </CalcShell>
  )
}
