import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function MutualFundCalculator({ calculator }: Props) {
  const [initial, setInitial] = useState('')
  const [monthly, setMonthly] = useState('')
  const [years, setYears] = useState('')
  const [returnRate, setReturnRate] = useState('8')
  const [expenseRatio, setExpenseRatio] = useState('0.5')

  const calc = () => {
    const P = parseFloat(initial) || 0, M = parseFloat(monthly) || 0, t = parseFloat(years)
    const r = (parseFloat(returnRate) - parseFloat(expenseRatio)) / 100 / 12, n = t * 12
    if (!t || (!M && !P)) return null
    const fv = P * Math.pow(1 + r, n) + M * ((Math.pow(1 + r, n) - 1) / r)
    return { fv, contributed: P + M * n, netGrowth: fv - (P + M * n) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Initial Investment" value={initial} onChange={setInitial} placeholder="5000" suffix="$" />
        <CalcField label="Monthly Investment" value={monthly} onChange={setMonthly} placeholder="300" suffix="$" />
        <CalcField label="Years" value={years} onChange={setYears} placeholder="15" />
        <CalcField label="Expected Return" value={returnRate} onChange={setReturnRate} placeholder="8" suffix="%" step="0.01" />
        <CalcField label="Expense Ratio" value={expenseRatio} onChange={setExpenseRatio} placeholder="0.5" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Future Value" value={fmtMoney(res.fv)} />
          <CalcResultCard label="Total Contributed" value={fmtMoney(res.contributed)} />
          <CalcResultCard label="Net Growth (After Fees)" value={fmtMoney(res.netGrowth)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
