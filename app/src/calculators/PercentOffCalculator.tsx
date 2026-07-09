import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function PercentOffCalculator({ calculator }: Props) {
  const [price, setPrice] = useState('')
  const [salePrice, setSalePrice] = useState('')
  const [mode, setMode] = useState('findFinal')
  const [percent, setPercent] = useState('')

  const calc = () => {
    if (mode === 'findFinal') {
      const P = parseFloat(price), pct = parseFloat(percent) / 100
      if (!P || isNaN(pct)) return null
      return { result: P * (1 - pct), label: 'Final Price', money: true }
    }
    const P = parseFloat(price), S = parseFloat(salePrice)
    if (!P || !S) return null
    return { result: ((P - S) / P) * 100, label: 'Percent Off', money: false }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Mode" value={mode} onChange={setMode} options={[{ value: 'findFinal', label: 'Find Final Price' }, { value: 'findPercent', label: 'Find % Off' }]} />
        <CalcField label="Original Price" value={price} onChange={setPrice} placeholder="100" suffix="$" />
        {mode === 'findFinal' ? (
          <CalcField label="Percent Off" value={percent} onChange={setPercent} placeholder="30" suffix="%" step="0.01" />
        ) : (
          <CalcField label="Sale Price" value={salePrice} onChange={setSalePrice} placeholder="70" suffix="$" />
        )}
      </CalcGrid>
      {res && (
        <CalcResults cols={2}>
          <CalcResultCard label={res.label} value={res.money ? fmtMoney(res.result) : `${fmt(res.result)}%`} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
