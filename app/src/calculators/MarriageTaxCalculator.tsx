import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

function estimateTax(income: number, brackets: [number, number][]) {
  let tax = 0, remaining = income, lastCap = 0
  for (const [cap, rate] of brackets) {
    const taxableInBracket = Math.min(remaining, cap - lastCap)
    if (taxableInBracket > 0) tax += taxableInBracket * rate
    remaining -= taxableInBracket
    lastCap = cap
    if (remaining <= 0) break
  }
  return tax
}

const singleBrackets: [number, number][] = [[11600, 0.10], [47150, 0.12], [100525, 0.22], [191950, 0.24], [243725, 0.32], [609350, 0.35], [Infinity, 0.37]]
const jointBrackets: [number, number][] = [[23200, 0.10], [94300, 0.12], [201050, 0.22], [383900, 0.24], [487450, 0.32], [731200, 0.35], [Infinity, 0.37]]

export default function MarriageTaxCalculator({ calculator }: Props) {
  const [income1, setIncome1] = useState('')
  const [income2, setIncome2] = useState('')

  const calc = () => {
    const I1 = parseFloat(income1), I2 = parseFloat(income2)
    if (!I1 || !I2) return null
    const separateTax = estimateTax(I1, singleBrackets) + estimateTax(I2, singleBrackets)
    const jointTax = estimateTax(I1 + I2, jointBrackets)
    return { separateTax, jointTax, difference: jointTax - separateTax }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Spouse 1 Income" value={income1} onChange={setIncome1} placeholder="60000" suffix="$" />
        <CalcField label="Spouse 2 Income" value={income2} onChange={setIncome2} placeholder="60000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Tax Filing Separately" value={fmtMoney(res.separateTax)} />
          <CalcResultCard label="Tax Filing Jointly" value={fmtMoney(res.jointTax)} />
          <CalcResultCard label={res.difference > 0 ? 'Marriage Penalty' : 'Marriage Bonus'} value={fmtMoney(Math.abs(res.difference))} color={res.difference > 0 ? '#ef4444' : '#10b981'} />
        </CalcResults>
      )}
      <p className="text-xs text-[#666] mt-4">Uses simplified 2024 US federal tax brackets, standard deduction not included.</p>
    </CalcShell>
  )
}
