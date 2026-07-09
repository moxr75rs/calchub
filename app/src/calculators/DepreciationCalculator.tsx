import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, CalcTable, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function DepreciationCalculator({ calculator }: Props) {
  const [cost, setCost] = useState('')
  const [salvage, setSalvage] = useState('')
  const [life, setLife] = useState('')

  const calc = () => {
    const C = parseFloat(cost), S = parseFloat(salvage) || 0, L = parseFloat(life)
    if (!C || !L) return null
    const annualDep = (C - S) / L
    const schedule: (string | number)[][] = []
    let bookValue = C
    for (let y = 1; y <= L; y++) {
      bookValue -= annualDep
      schedule.push([y, fmtMoney(annualDep), fmtMoney(Math.max(bookValue, S))])
    }
    return { annualDep, schedule }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Asset Cost" value={cost} onChange={setCost} placeholder="20000" suffix="$" />
        <CalcField label="Salvage Value" value={salvage} onChange={setSalvage} placeholder="2000" suffix="$" />
        <CalcField label="Useful Life" value={life} onChange={setLife} placeholder="5" suffix="years" />
      </CalcGrid>
      {res && (
        <>
          <CalcResults cols={2}>
            <CalcResultCard label="Annual Depreciation" value={fmtMoney(res.annualDep)} color="#7c3aed" />
          </CalcResults>
          <CalcTable columns={['Year', 'Depreciation', 'Book Value']} rows={res.schedule} />
        </>
      )}
    </CalcShell>
  )
}
