import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function RothIRACalculator({ calculator }: Props) {
  const [balance, setBalance] = useState('')
  const [monthly, setMonthly] = useState('')
  const [years, setYears] = useState('')
  const [rate, setRate] = useState('7')

  const calc = () => {
    const B = parseFloat(balance) || 0, M = parseFloat(monthly), t = parseFloat(years), r = parseFloat(rate) / 100 / 12, n = t * 12
    if (!M || !t) return null
    const fv = B * Math.pow(1 + r, n) + M * ((Math.pow(1 + r, n) - 1) / r)
    const contributed = B + M * n
    return { fv, contributed, growth: fv - contributed }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Current Balance" value={balance} onChange={setBalance} placeholder="5000" suffix="$" />
        <CalcField label="Monthly Contribution" value={monthly} onChange={setMonthly} placeholder="500" suffix="$" />
        <CalcField label="Years to Grow" value={years} onChange={setYears} placeholder="30" />
        <CalcField label="Expected Return" value={rate} onChange={setRate} placeholder="7" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Future Value (Tax-Free)" value={fmtMoney(res.fv)} />
          <CalcResultCard label="Total Contributed" value={fmtMoney(res.contributed)} />
          <CalcResultCard label="Investment Growth" value={fmtMoney(res.growth)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
