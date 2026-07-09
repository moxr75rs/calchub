import { useState } from 'react'
import { Code } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function Base64EncodeDecode({ calculator }: Props) {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [input, setInput] = useState('Hello, World!')
  const [error, setError] = useState('')

  let output = ''
  try {
    if (mode === 'encode') {
      output = btoa(unescape(encodeURIComponent(input)))
    } else {
      output = decodeURIComponent(escape(atob(input)))
    }
    if (error) setError('')
  } catch {
    output = ''
  }

  const isInvalid = (() => {
    try {
      if (mode === 'decode') atob(input)
      return false
    } catch {
      return true
    }
  })()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Code className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button onClick={() => setMode('encode')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${mode === 'encode' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'}`}>
            Encode
          </button>
          <button onClick={() => setMode('decode')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${mode === 'decode' ? 'bg-[#4f46e5] text-white' : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f0f0f0]'}`}>
            Decode
          </button>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-[#888888] mb-2">{mode === 'encode' ? 'Text' : 'Base64'}</label>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={4}
            className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] mono text-sm focus:border-[#4f46e5] focus:outline-none" />
        </div>

        <div>
          <label className="block text-sm text-[#888888] mb-2">{mode === 'encode' ? 'Base64' : 'Text'}</label>
          {isInvalid ? (
            <p className="text-sm text-red-400">Invalid Base64 input.</p>
          ) : (
            <div className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#4f46e5] mono text-sm break-all min-h-[60px]">
              {output}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
