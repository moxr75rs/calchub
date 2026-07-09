import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard, fmt } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

export default function HalfLifeCalculator({ calculator }: Props) {
  const [mode, setMode] = useState('remaining')
  const [n0, setN0] = useState('')
  const [halfLife, setHalfLife] = useState('')
  const [time, setTime] = useState('')
  const [nt, setNt] = useState('')

  const calc = () => {
    const N0 = parseFloat(n0)
    if (mode === 'remaining') {
      const T = parseFloat(halfLife), t = parseFloat(time)
      if (!N0 || !T || isNaN(t)) return null
      const Nt = N0 * Math.pow(0.5, t / T)
      return { label: 'Remaining Quantity', value: fmt(Nt, 4) }
    }
    if (mode === 'halflife') {
      const t = parseFloat(time), Nt = parseFloat(nt)
      if (!N0 || !t || !Nt || Nt >= N0) return null
      const T = (t * Math.log(0.5)) / Math.log(Nt / N0)
      return { label: 'Half-Life', value: fmt(T, 4) }
    }
    // find time
    const T = parseFloat(halfLife), Nt = parseFloat(nt)
    if (!N0 || !T || !Nt || Nt >= N0 || Nt <= 0) return null
    const t = T * (Math.log(Nt / N0) / Math.log(0.5))
    return { label: 'Elapsed Time', value: fmt(t, 4) }
  }
  const res = calc()

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={4}>
        <CalcField label="Solve For" value={mode} onChange={setMode} options={[
          { value: 'remaining', label: 'Remaining Quantity' },
          { value: 'halflife', label: 'Half-Life' },
          { value: 'time', label: 'Elapsed Time' },
        ]} />
        <CalcField label="Initial Quantity (N₀)" value={n0} onChange={setN0} placeholder="100" />
        {mode !== 'halflife' && <CalcField label="Half-Life" value={halfLife} onChange={setHalfLife} placeholder="5.3" />}
        {mode !== 'remaining' && <CalcField label="Remaining Quantity (N(t))" value={nt} onChange={setNt} placeholder="25" />}
        {mode !== 'time' && <CalcField label="Elapsed Time" value={time} onChange={setTime} placeholder="10" />}
      </CalcGrid>
      {res && (
        <CalcResults cols={1}>
          <CalcResultCard label={res.label} value={res.value} color="#7c3aed" />
        </CalcResults>
      )}
    </CalcShell>
  )
}
