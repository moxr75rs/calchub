import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function PresentValueCalculator({ calculator }: Props) {
  const [futureValue, setFutureValue] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const FV = parseFloat(futureValue), r = parseFloat(rate) / 100, t = parseFloat(years)
    if (!FV || !r || !t) return null
    return { pv: FV / Math.pow(1 + r, t) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Future Value" value={futureValue} onChange={setFutureValue} placeholder="50000" suffix="$" />
        <CalcField label="Discount Rate" value={rate} onChange={setRate} placeholder="6" suffix="%" step="0.01" />
        <CalcField label="Time Period" value={years} onChange={setYears} placeholder="10" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Present Value" value={fmtMoney(res.pv)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
