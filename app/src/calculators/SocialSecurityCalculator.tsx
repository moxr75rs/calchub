import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function SocialSecurityCalculator({ calculator }: Props) {
  const [avgMonthlyIncome, setAvgMonthlyIncome] = useState('')
  const [claimAge, setClaimAge] = useState('67')

  const calc = () => {
    const A = parseFloat(avgMonthlyIncome)
    const age = parseFloat(claimAge)
    if (!A) return null
    // Simplified bend-point-style estimate (not official SSA formula)
    let base = A * 0.9
    if (A > 1174) base = 1174 * 0.9 + (Math.min(A, 7078) - 1174) * 0.32
    if (A > 7078) base += (A - 7078) * 0.15
    let adjustment = 1
    if (age < 67) adjustment = 1 - (67 - age) * 0.065
    if (age > 67) adjustment = 1 + (age - 67) * 0.08
    const monthly = base * adjustment
    return { monthly, annual: monthly * 12 }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Average Monthly Income" value={avgMonthlyIncome} onChange={setAvgMonthlyIncome} placeholder="5000" suffix="$" />
        <CalcField label="Claiming Age" value={claimAge} onChange={setClaimAge} options={[{ value: '62', label: '62' }, { value: '65', label: '65' }, { value: '67', label: '67 (Full)' }, { value: '70', label: '70' }]} />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Estimated Monthly Benefit" value={fmtMoney(res.monthly)} />
          <CalcResultCard label="Estimated Annual Benefit" value={fmtMoney(res.annual)} color="#7c3aed" />
        </CalcResults>
      )}
      <p className="text-xs text-[#666] mt-4">This is a simplified estimate. Actual Social Security benefits depend on your official SSA earnings record.</p>
    </CalcShell>
  )
}
