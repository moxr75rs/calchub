import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CDCalculator({ calculator }: Props) {
  const [deposit, setDeposit] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState('')
  const [freq, setFreq] = useState('12')

  const calc = () => {
    const P = parseFloat(deposit), r = parseFloat(rate) / 100, t = parseFloat(years), n = parseFloat(freq)
    if (!P || !r || !t || !n) return null
    const total = P * Math.pow(1 + r / n, n * t)
    return { interest: total - P, total }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Deposit" value={deposit} onChange={setDeposit} placeholder="10000" suffix="$" />
        <CalcField label="Annual Rate" value={rate} onChange={setRate} placeholder="4.5" suffix="%" step="0.01" />
        <CalcField label="Term" value={years} onChange={setYears} placeholder="2" suffix="years" />
        <CalcField label="Compounding" value={freq} onChange={setFreq} options={[{ value: '365', label: 'Daily' }, { value: '12', label: 'Monthly' }, { value: '4', label: 'Quarterly' }, { value: '1', label: 'Annually' }]} />
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label="Interest Earned" value={fmtMoney(res.interest)} color="#7c3aed" />
          <CalcResultCard label="Maturity Value" value={fmtMoney(res.total)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
