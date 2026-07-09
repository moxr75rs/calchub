import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

const lifeExpectancyFactors: Record<number, number> = {
  73: 26.5, 74: 25.5, 75: 24.6, 76: 23.7, 77: 22.9, 78: 22.0, 79: 21.1, 80: 20.2,
  81: 19.4, 82: 18.5, 83: 17.7, 84: 16.8, 85: 16.0, 86: 15.2, 87: 14.4, 88: 13.7,
  89: 12.9, 90: 12.2,
}

export default function RMDCalculator({ calculator }: Props) {
  const [balance, setBalance] = useState('')
  const [age, setAge] = useState('')

  const calc = () => {
    const B = parseFloat(balance), A = Math.round(parseFloat(age))
    if (!B || !A) return null
    const factor = lifeExpectancyFactors[A] || (A < 73 ? 27.4 : 11.5)
    return { rmd: B / factor, factor }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Account Balance (Dec 31)" value={balance} onChange={setBalance} placeholder="500000" suffix="$" />
        <CalcField label="Your Age" value={age} onChange={setAge} placeholder="75" />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Required Minimum Distribution" value={fmtMoney(res.rmd)} />
          <CalcResultCard label="IRS Life Expectancy Factor" value={res.factor.toString()} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
