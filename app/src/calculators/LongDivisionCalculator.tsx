import { useState } from 'react'
import type { Calculator as CalculatorType } from '@/types'
import { CalcShell, CalcHeader, CalcGrid, CalcField, CalcResults, CalcResultCard } from '@/components/calc-ui'

interface Props { calculator: CalculatorType }

interface Step { bringDown: string; subtractFrom: string; multiple: string; digit: string }

function longDivide(dividend: number, divisor: number) {
  const dividendStr = Math.abs(dividend).toString()
  const steps: Step[] = []
  let remainder = 0
  let quotient = ''
  for (let i = 0; i < dividendStr.length; i++) {
    remainder = remainder * 10 + parseInt(dividendStr[i])
    const digit = Math.floor(remainder / divisor)
    const subtract = digit * divisor
    steps.push({
      bringDown: dividendStr[i],
      subtractFrom: `${remainder}`,
      multiple: `${subtract}`,
      digit: `${digit}`,
    })
    quotient += digit
    remainder -= subtract
  }
  quotient = quotient.replace(/^0+(?=\d)/, '')
  return { quotient: parseInt(quotient) || 0, remainder, steps }
}

export default function LongDivisionCalculator({ calculator }: Props) {
  const [dividend, setDividend] = useState('')
  const [divisor, setDivisor] = useState('')

  const D = parseInt(dividend), V = parseInt(divisor)
  const valid = !isNaN(D) && !isNaN(V) && V !== 0 && D >= 0
  const res = valid ? longDivide(D, V) : null

  return (
    <CalcShell>
      <CalcHeader calculator={calculator} />
      <CalcGrid cols={2}>
        <CalcField label="Dividend" value={dividend} onChange={setDividend} placeholder="847" />
        <CalcField label="Divisor" value={divisor} onChange={setDivisor} placeholder="4" />
      </CalcGrid>
      {divisor && V === 0 && <p className="text-sm text-red-400 mb-4">Divisor cannot be zero.</p>}
      {res && (
        <>
          <CalcResults cols={2}>
            <CalcResultCard label="Quotient" value={`${res.quotient}`} color="#7c3aed" />
            <CalcResultCard label="Remainder" value={`${res.remainder}`} />
          </CalcResults>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1a1a1a]">
                  <th className="py-2 text-left text-[#888888] font-medium">Bring Down</th>
                  <th className="py-2 text-right text-[#888888] font-medium">Value</th>
                  <th className="py-2 text-right text-[#888888] font-medium">÷ Divisor → Digit</th>
                  <th className="py-2 text-right text-[#888888] font-medium">Subtract</th>
                </tr>
              </thead>
              <tbody>
                {res.steps.map((s, i) => (
                  <tr key={i} className="border-b border-[#1a1a1a]/50">
                    <td className="py-2 text-left text-[#f0f0f0]">{s.bringDown}</td>
                    <td className="py-2 text-right text-[#f0f0f0]">{s.subtractFrom}</td>
                    <td className="py-2 text-right text-[#f0f0f0]">{s.digit}</td>
                    <td className="py-2 text-right text-[#f0f0f0]">{s.multiple}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </CalcShell>
  )
}
