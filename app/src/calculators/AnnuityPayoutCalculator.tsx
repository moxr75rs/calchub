import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function AnnuityPayoutCalculator({ calculator }: Props) {
  const [lumpSum, setLumpSum] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const PV = parseFloat(lumpSum), r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!PV || !r || !n) return null
    const payment = (PV * r) / (1 - Math.pow(1 + r, -n))
    return { payment, total: payment * n }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Lump Sum" value={lumpSum} onChange={setLumpSum} placeholder="100000" suffix="$" />
        <CalcField label="Annual Rate" value={rate} onChange={setRate} placeholder="5" suffix="%" step="0.01" />
        <CalcField label="Payout Period" value={years} onChange={setYears} placeholder="15" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Monthly Payout" value={fmtMoney(res.payment)} />
          <CalcResultCard label="Total Payout" value={fmtMoney(res.total)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
