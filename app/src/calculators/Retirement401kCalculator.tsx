import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function Retirement401kCalculator({ calculator }: Props) {
  const [balance, setBalance] = useState('')
  const [salary, setSalary] = useState('')
  const [contribPct, setContribPct] = useState('')
  const [matchPct, setMatchPct] = useState('')
  const [years, setYears] = useState('')
  const [returnRate, setReturnRate] = useState('7')

  const calc = () => {
    const B = parseFloat(balance) || 0, S = parseFloat(salary), c = parseFloat(contribPct) / 100, m = parseFloat(matchPct) / 100, t = parseFloat(years), r = parseFloat(returnRate) / 100
    if (!S || !c || !t) return null
    const annualContribution = S * c + S * Math.min(c, m)
    let bal = B
    for (let i = 0; i < t; i++) {
      bal = bal * (1 + r) + annualContribution
    }
    return { balance: bal, totalContributed: annualContribution * t + B }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Current 401k Balance" value={balance} onChange={setBalance} placeholder="10000" suffix="$" />
        <CalcField label="Annual Salary" value={salary} onChange={setSalary} placeholder="60000" suffix="$" />
        <CalcField label="Your Contribution" value={contribPct} onChange={setContribPct} placeholder="6" suffix="%" />
        <CalcField label="Employer Match" value={matchPct} onChange={setMatchPct} placeholder="3" suffix="%" />
        <CalcField label="Years to Retirement" value={years} onChange={setYears} placeholder="25" />
        <CalcField label="Expected Annual Return" value={returnRate} onChange={setReturnRate} placeholder="7" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Projected Balance" value={fmtMoney(res.balance)} />
          <CalcResultCard label="Total Contributed" value={fmtMoney(res.totalContributed)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
