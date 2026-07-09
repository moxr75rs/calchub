import { useState } from 'react'
import { KeyRound, Copy, RefreshCw, Check } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const LOWER = 'abcdefghijklmnopqrstuvwxyz'
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const NUMS = '0123456789'
const SYMS = '!@#$%^&*()_+-=[]{}|;:,.<>?'

export default function PasswordGenerator({ calculator }: Props) {
  const [length, setLength] = useState(16)
  const [useUpper, setUseUpper] = useState(true)
  const [useNums, setUseNums] = useState(true)
  const [useSyms, setUseSyms] = useState(true)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    let chars = LOWER
    if (useUpper) chars += UPPER
    if (useNums) chars += NUMS
    if (useSyms) chars += SYMS
    let result = ''
    const array = new Uint32Array(length)
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(array)
      for (let i = 0; i < length; i++) result += chars[array[i] % chars.length]
    } else {
      for (let i = 0; i < length; i++) result += chars[Math.floor(Math.random() * chars.length)]
    }
    setPassword(result)
    setCopied(false)
  }

  const copy = () => {
    if (!password) return
    navigator.clipboard?.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const strength = () => {
    let score = 0
    if (length >= 12) score++
    if (length >= 16) score++
    if (useUpper) score++
    if (useNums) score++
    if (useSyms) score++
    if (score <= 2) return { label: 'Weak', color: 'text-red-400' }
    if (score <= 3) return { label: 'Moderate', color: 'text-yellow-400' }
    return { label: 'Strong', color: 'text-[#22c55e]' }
  }

  const s = strength()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <KeyRound className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-[#888888] mb-2">Length: {length}</label>
          <input type="range" min="6" max="64" value={length} onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-[#4f46e5]" />
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <label className="flex items-center gap-2 text-sm text-[#888888]">
            <input type="checkbox" checked={useUpper} onChange={(e) => setUseUpper(e.target.checked)} className="accent-[#4f46e5]" /> Uppercase
          </label>
          <label className="flex items-center gap-2 text-sm text-[#888888]">
            <input type="checkbox" checked={useNums} onChange={(e) => setUseNums(e.target.checked)} className="accent-[#4f46e5]" /> Numbers
          </label>
          <label className="flex items-center gap-2 text-sm text-[#888888]">
            <input type="checkbox" checked={useSyms} onChange={(e) => setUseSyms(e.target.checked)} className="accent-[#4f46e5]" /> Symbols
          </label>
        </div>

        <button onClick={generate} className="flex items-center gap-2 px-4 py-3 bg-[#4f46e5] text-white rounded-lg hover:bg-[#4338ca] transition-colors mb-6">
          <RefreshCw className="w-4 h-4" /> Generate Password
        </button>

        {password && (
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 flex items-center justify-between gap-4">
            <span className="mono text-lg text-[#f0f0f0] break-all">{password}</span>
            <button onClick={copy} className="shrink-0 p-2 rounded-lg bg-[#111111] border border-[#222] text-[#888888] hover:text-[#f0f0f0]">
              {copied ? <Check className="w-4 h-4 text-[#22c55e]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        )}
        {password && (
          <p className={`text-sm mt-3 ${s.color}`}>Strength: {s.label}</p>
        )}
      </div>
    </div>
  )
}
