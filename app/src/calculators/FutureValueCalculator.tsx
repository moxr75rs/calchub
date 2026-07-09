import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function FutureValueCalculator({ calculator }: Props) {
  const [presentValue, setPresentValue] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const PV = parseFloat(presentValue), r = parseFloat(rate) / 100, t = parseFloat(years)
    if (!PV || !r || !t) return null
    return { fv: PV * Math.pow(1 + r, t) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Present Value" value={presentValue} onChange={setPresentValue} placeholder="10000" suffix="$" />
        <CalcField label="Growth Rate" value={rate} onChange={setRate} placeholder="6" suffix="%" step="0.01" />
        <CalcField label="Time Period" value={years} onChange={setYears} placeholder="10" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Future Value" value={fmtMoney(res.fv)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
