import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function FHALoanCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [downPct, setDownPct] = useState('3.5')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('30')

  const calc = () => {
    const P = parseFloat(price), dpPct = parseFloat(downPct) / 100, r = parseFloat(rate) / 100 / 12, years_ = parseFloat(years), n = years_ * 12
    if (!P || !r || !n) return null
    const loanAmount = P * (1 - dpPct)
    const upfrontMIP = loanAmount * 0.0175
    const totalLoan = loanAmount + upfrontMIP
    const monthlyMIP = (loanAmount * 0.0055) / 12
    const monthlyPI = (totalLoan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { downPayment: P * dpPct, loanAmount, upfrontMIP, monthlyMIP, monthlyPI, totalMonthly: monthlyPI + monthlyMIP }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Home Price" value={price} onChange={setPrice} placeholder="300000" suffix="$" />
        <CalcField label="Down Payment" value={downPct} onChange={setDownPct} placeholder="3.5" suffix="%" step="0.01" />
        <CalcField label="Interest Rate" value={rate} onChange={setRate} placeholder="6" suffix="%" step="0.01" />
        <CalcField label="Term" value={years} onChange={setYears} placeholder="30" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Down Payment" value={fmtMoney(res.downPayment)} />
          <CalcResultCard label="Principal & Interest" value={fmtMoney(res.monthlyPI)} />
          <CalcResultCard label="Monthly MIP" value={fmtMoney(res.monthlyMIP)} color="#7c3aed" />
          <CalcResultCard label="Total Monthly Payment" value={fmtMoney(res.totalMonthly)} color="#10b981" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
