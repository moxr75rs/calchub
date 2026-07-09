import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function VATCalculator({ calculator }: Props) {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('15')
  const [mode, setMode] = useState('exclusive')

  const calc = () => {
    const A = parseFloat(amount), r = parseFloat(rate) / 100
    if (!A || isNaN(r)) return null
    if (mode === 'exclusive') {
      const vat = A * r
      return { vat, net: A, gross: A + vat }
    }
    const net = A / (1 + r)
    return { vat: A - net, net, gross: A }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={3}>
        <CalcField label="Amount" value={amount} onChange={setAmount} placeholder="100" suffix="$" />
        <CalcField label="VAT Rate" value={rate} onChange={setRate} placeholder="15" suffix="%" step="0.01" />
        <CalcField label="Amount Type" value={mode} onChange={setMode} options={[{ value: 'exclusive', label: 'VAT Exclusive' }, { value: 'inclusive', label: 'VAT Inclusive' }]} />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Net Amount" value={fmtMoney(res.net)} />
          <CalcResultCard label="VAT" value={fmtMoney(res.vat)} color="#7c3aed" />
          <CalcResultCard label="Gross Amount" value={fmtMoney(res.gross)} />
        </CalcResults>
      )}
    </CalcShell>
  )
}
