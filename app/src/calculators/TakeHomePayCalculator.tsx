import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function TakeHomePayCalculator({ calculator }: Props) {
  const [gross, setGross] = useState('')
  const [taxRate, setTaxRate] = useState('')
  const [otherDeductions, setOtherDeductions] = useState('')

  const calc = () => {
    const G = parseFloat(gross), t = parseFloat(taxRate) / 100, D = parseFloat(otherDeductions) || 0
    if (!G || isNaN(t)) return null
    const tax = G * t
    const takeHome = G - tax - D
    return { tax, takeHome }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Gross Pay" value={gross} onChange={setGross} placeholder="5000" suffix="$" />
        <CalcField label="Total Tax Rate" value={taxRate} onChange={setTaxRate} placeholder="22" suffix="%" step="0.01" />
        <CalcField label="Other Deductions" value={otherDeductions} onChange={setOtherDeductions} placeholder="200" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Total Deductions" value={fmtMoney(res.tax + (parseFloat(otherDeductions) || 0))} color="#7c3aed" />
          <CalcResultCard label="Take-Home Pay" value={fmtMoney(res.takeHome)} color="#10b981" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
