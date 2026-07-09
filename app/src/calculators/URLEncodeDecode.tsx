import { useState } from 'react'
import { Link2 } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function URLEncodeDecode({ calculator }: Props) {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [input, setInput] = useState('https://example.com/search?q=hello world&lang=en')

  let output = ''
  let invalid = false
  try {
    output = mode === 'encode' ? encodeURIComponent(input) : decodeURIComponent(input)
  } catch {
    invalid = true
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Link2 className="w-5 h-5 text-[#4f46e5]" />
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
          <label className="block text-sm text-[#888888] mb-2">Input</label>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={3}
            className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] mono text-sm focus:border-[#4f46e5] focus:outline-none" />
        </div>

        <div>
          <label className="block text-sm text-[#888888] mb-2">Output</label>
          {invalid ? (
            <p className="text-sm text-red-400">Invalid input for decoding.</p>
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
