import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function RentVsBuyCalculator({ calculator }: Props) {
  const [rent, setRent] = useState('')
  const [homePrice, setHomePrice] = useState('')
  const [downPct, setDownPct] = useState('20')
  const [rate, setRate] = useState('6.5')
  const [years, setYears] = useState('10')

  const calc = () => {
    const R = parseFloat(rent), P = parseFloat(homePrice), dpPct = parseFloat(downPct) / 100, r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12
    if (!R || !P || !n) return null
    const loan = P * (1 - dpPct)
    const monthly = (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const totalRentCost = R * n
    const totalBuyCost = P * dpPct + monthly * n
    return { monthly, totalRentCost, totalBuyCost, difference: totalBuyCost - totalRentCost }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Monthly Rent" value={rent} onChange={setRent} placeholder="1800" suffix="$" />
        <CalcField label="Home Price" value={homePrice} onChange={setHomePrice} placeholder="350000" suffix="$" />
        <CalcField label="Down Payment" value={downPct} onChange={setDownPct} placeholder="20" suffix="%" />
        <CalcField label="Mortgage Rate" value={rate} onChange={setRate} placeholder="6.5" suffix="%" step="0.01" />
        <CalcField label="Time Horizon" value={years} onChange={setYears} placeholder="10" suffix="years" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Est. Monthly Mortgage" value={fmtMoney(res.monthly)} />
          <CalcResultCard label={`Total Rent Cost (${years}y)`} value={fmtMoney(res.totalRentCost)} />
          <CalcResultCard label={`Total Buy Cost (${years}y)`} value={fmtMoney(res.totalBuyCost)} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
