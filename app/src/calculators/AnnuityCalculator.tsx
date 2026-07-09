import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function AnnuityCalculator({ calculator }: Props) {
  const [payment, setPayment] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const PMT = parseFloat(payment), r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!PMT || !r || !n) return null
    const fv = PMT * ((Math.pow(1 + r, n) - 1) / r)
    return { fv, totalDeposited: PMT * n, growth: fv - PMT * n }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Monthly Contribution" value={payment} onChange={setPayment} placeholder="300" suffix="$" />
        <CalcField label="Annual Return Rate" value={rate} onChange={setRate} placeholder="6" suffix="%" step="0.01" />
        <CalcField label="Years" value={years} onChange={setYears} placeholder="20" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Future Value" value={fmtMoney(res.fv)} />
          <CalcResultCard label="Total Deposited" value={fmtMoney(res.totalDeposited)} />
          <CalcResultCard label="Growth" value={fmtMoney(res.growth)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
