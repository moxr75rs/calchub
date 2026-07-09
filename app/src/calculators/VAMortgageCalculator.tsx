import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function VAMortgageCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [downPct, setDownPct] = useState('0')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('30')
  const [firstUse, setFirstUse] = useState('yes')

  const calc = () => {
    const P = parseFloat(price), dpPct = parseFloat(downPct) / 100, r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!P || !r || !n) return null
    const loanAmount = P * (1 - dpPct)
    const feeRate = firstUse === 'yes' ? (dpPct >= 0.1 ? 0.0125 : dpPct >= 0.05 ? 0.015 : 0.0215) : (dpPct >= 0.1 ? 0.0125 : dpPct >= 0.05 ? 0.015 : 0.033)
    const fundingFee = loanAmount * feeRate
    const totalLoan = loanAmount + fundingFee
    const monthly = (totalLoan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return { downPayment: P * dpPct, loanAmount, fundingFee, monthly, total: monthly * n }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Home Price" value={price} onChange={setPrice} placeholder="300000" suffix="$" />
        <CalcField label="Down Payment" value={downPct} onChange={setDownPct} placeholder="0" suffix="%" step="0.01" />
        <CalcField label="Interest Rate" value={rate} onChange={setRate} placeholder="5.8" suffix="%" step="0.01" />
        <CalcField label="Term" value={years} onChange={setYears} placeholder="30" suffix="years" />
        <CalcField label="First-Time Use" value={firstUse} onChange={setFirstUse} options={[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]} />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="VA Funding Fee" value={fmtMoney(res.fundingFee)} />
          <CalcResultCard label="Monthly Payment" value={fmtMoney(res.monthly)} />
          <CalcResultCard label="Total Payment" value={fmtMoney(res.total)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
