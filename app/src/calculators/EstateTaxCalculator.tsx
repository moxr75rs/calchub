import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmtMoney } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function EstateTaxCalculator({ calculator }: Props) {
  const [estateValue, setEstateValue] = useState('')
  const [exemption, setExemption] = useState('13610000')

  const calc = () => {
    const E = parseFloat(estateValue), Ex = parseFloat(exemption)
    if (!E) return null
    const taxable = Math.max(0, E - Ex)
    const tax = taxable * 0.40
    return { taxable, tax, netToHeirs: E - tax }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Total Estate Value" value={estateValue} onChange={setEstateValue} placeholder="15000000" suffix="$" />
        <CalcField label="Federal Exemption" value={exemption} onChange={setExemption} placeholder="13610000" suffix="$" />
      </CalcGrid>
      {res && (
        <CalcResults>
          <CalcResultCard label="Taxable Estate" value={fmtMoney(res.taxable)} />
          <CalcResultCard label="Estate Tax (40%)" value={fmtMoney(res.tax)} color="#ef4444" />
          <CalcResultCard label="Net to Heirs" value={fmtMoney(res.netToHeirs)} color="#10b981" />
        </CalcResults>
      )}
      <p className="text-xs text-[#666] mt-4">Uses simplified flat 40% federal estate tax rate above the exemption threshold.</p>
    </CalcShell>
  )
}
