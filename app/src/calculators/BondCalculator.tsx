import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function BondCalculator({ calculator }: Props) {
  const [faceValue, setFaceValue] = useState('')
  const [couponRate, setCouponRate] = useState('')
  const [marketRate, setMarketRate] = useState('')
  const [years, setYears] = useState('')

  const calc = () => {
    const F = parseFloat(faceValue), c = parseFloat(couponRate) / 100, r = parseFloat(marketRate) / 100, n = parseFloat(years)
    if (!F || isNaN(c) || !r || !n) return null
    const coupon = F * c
    let price = 0
    for (let t = 1; t <= n; t++) price += coupon / Math.pow(1 + r, t)
    price += F / Math.pow(1 + r, n)
    const currentYield = (coupon / price) * 100
    return { price, coupon, currentYield }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Face Value" value={faceValue} onChange={setFaceValue} placeholder="1000" suffix="$" />
        <CalcField label="Coupon Rate" value={couponRate} onChange={setCouponRate} placeholder="5" suffix="%" step="0.01" />
        <CalcField label="Market Rate (YTM)" value={marketRate} onChange={setMarketRate} placeholder="6" suffix="%" step="0.01" />
        <CalcField label="Years to Maturity" value={years} onChange={setYears} placeholder="10" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Bond Price" value={fmtMoney(res.price)} />
          <CalcResultCard label="Annual Coupon Payment" value={fmtMoney(res.coupon)} />
          <CalcResultCard label="Current Yield" value={`${fmt(res.currentYield)}%`} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
