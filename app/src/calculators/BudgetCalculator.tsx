import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function BudgetCalculator({ calculator }: Props) {
  const [income, setIncome] = useState('')

  const calc = () => {
    const I = parseFloat(income)
    if (!I) return null
    return { needs: I * 0.5, wants: I * 0.3, savings: I * 0.2 }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={1}>
        <CalcField label="Monthly After-Tax Income" value={income} onChange={setIncome} placeholder="4000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Needs (50%)" value={fmtMoney(res.needs)} />
          <CalcResultCard label="Wants (30%)" value={fmtMoney(res.wants)} color="#7c3aed" />
          <CalcResultCard label="Savings & Debt (20%)" value={fmtMoney(res.savings)} color="#10b981" />
        </CalcResults>
      )}
      <p className="text-xs text-[#666] mt-4">Based on the popular 50/30/20 budgeting rule.</p>
    </CalcShell>
  )
}
