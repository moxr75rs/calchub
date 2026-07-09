import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function CashBackOrLowInterestCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [cashBack, setCashBack] = useState('')
  const [lowRate, setLowRate] = useState('')
  const [normalRate, setNormalRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const P = parseFloat(price), CB = parseFloat(cashBack), rLow = parseFloat(lowRate) / 100 / 12
    const rNorm = parseFloat(normalRate) / 100 / 12, n = parseFloat(years) * 12
    if (!P || !n) return null
    const payLow = (P * rLow * Math.pow(1 + rLow, n)) / (Math.pow(1 + rLow, n) - 1)
    const cashBackLoan = P - CB
    const payCashBack = (cashBackLoan * rNorm * Math.pow(1 + rNorm, n)) / (Math.pow(1 + rNorm, n) - 1)
    const totalLow = payLow * n
    const totalCashBack = payCashBack * n
    return { payLow, totalLow, payCashBack, totalCashBack, betterOption: totalLow < totalCashBack ? 'Low Interest' : 'Cash Back' }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Vehicle Price" value={price} onChange={setPrice} placeholder="30000" suffix="$" />
        <CalcField label="Cash Back Offer" value={cashBack} onChange={setCashBack} placeholder="2000" suffix="$" />
        <CalcField label="Low Interest Rate" value={lowRate} onChange={setLowRate} placeholder="0.9" suffix="%" step="0.01" />
        <CalcField label="Normal Rate (w/ Cash Back)" value={normalRate} onChange={setNormalRate} placeholder="6.5" suffix="%" step="0.01" />
        <CalcField label="Loan Term" value={years} onChange={setYears} placeholder="5" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Total Cost (Low Interest)" value={fmtMoney(res.totalLow)} />
          <CalcResultCard label="Total Cost (Cash Back)" value={fmtMoney(res.totalCashBack)} />
          <CalcResultCard label="Better Option" value={res.betterOption} color="#10b981" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
