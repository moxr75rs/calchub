import type { ReactNode } from 'react'
import { Calculator } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

export function CalcHeader({ calculator }: { calculator: CalculatorType }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
        <Calculator className="w-5 h-5 text-[#4f46e5]" />
      </div>
      <div>
        <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
        {calculator.formula && <p className="text-xs text-[#888888]">{calculator.formula}</p>}
      </div>
    </div>
  )
}

export function CalcShell({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">{children}</div>
    </div>
  )
}

export function CalcGrid({ children, cols = 3 }: { children: ReactNode; cols?:1 | 2 | 3 | 4 }) {
  const colClass = cols === 2 ? 'sm:grid-cols-2' : cols === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
  return <div className={`grid grid-cols-1 ${colClass} gap-4 mb-6`}>{children}</div>
}

export function CalcField({
  label,
  value,
  onChange,
  placeholder,
  type = 'number',
  step,
  suffix,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: 'number' | 'text' | 'date'
  step?: string
  suffix?: string
  options?: { value: string; label: string }[]
}) {
  return (
    <div>
      <label className="block text-sm text-[#888888] mb-2">{label}{suffix ? ` (${suffix})` : ''}</label>
      {options ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          step={step}
          className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none"
        />
      )}
    </div>
  )
}

export function CalcResults({ children, cols = 3 }: { children: ReactNode; cols?: 1 | 2 | 3 | 4 }) {
  const colClass = cols === 2 ? 'sm:grid-cols-2' : cols === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
  return <div className={`grid grid-cols-1 ${colClass} gap-4`}>{children}</div>
}

export function CalcResultCard({
  label,
  value,
  color = '#4f46e5',
}: {
  label: string
  value: string
  color?: string
}) {
  return (
    <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
      <p className="text-xs text-[#888888]">{label}</p>
      <p className="text-xl font-light" style={{ color }}>{value}</p>
    </div>
  )
}

export function CalcTable({
  columns,
  rows,
}: {
  columns: string[]
  rows: (string | number)[][]
}) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#1a1a1a]">
            {columns.map((c, i) => (
              <th key={i} className={`py-2 text-[#888888] font-medium ${i === 0 ? 'text-left' : 'text-right'}`}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="border-b border-[#1a1a1a]/50">
              {row.map((cell, ci) => (
                <td key={ci} className={`py-2 ${ci === 0 ? 'text-left text-[#f0f0f0]' : 'text-right text-[#f0f0f0]'}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const fmt = (n: number, digits = 2) =>
  n.toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits })

export const fmtMoney = (n: number, symbol = '$') => `${symbol}${fmt(n)}`
