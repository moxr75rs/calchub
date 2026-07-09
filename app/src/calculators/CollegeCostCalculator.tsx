import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CollegeCostCalculator({ calculator }: Props) {
  const [currentCost, setCurrentCost] = useState('')
  const [years, setYears] = useState('')
  const [inflation, setInflation] = useState('5')

  const calc = () => {
    const C = parseFloat(currentCost), t = parseFloat(years), i = parseFloat(inflation) / 100
    if (!C || !t) return null
    const futureCost = C * Math.pow(1 + i, t)
    return { futureCost, fourYearTotal: futureCost * 4 }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Current Annual Cost" value={currentCost} onChange={setCurrentCost} placeholder="25000" suffix="$" />
        <CalcField label="Years Until Enrollment" value={years} onChange={setYears} placeholder="10" />
        <CalcField label="Education Inflation" value={inflation} onChange={setInflation} placeholder="5" suffix="%" step="0.01" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Future Annual Cost" value={fmtMoney(res.futureCost)} />
          <CalcResultCard label="Est. 4-Year Total" value={fmtMoney(res.fourYearTotal)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
