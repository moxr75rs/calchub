import { useState } from 'react'
import { Wifi } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function BandwidthCalculator({ calculator }: Props) {
  const [fileSize, setFileSize] = useState('10')
  const [fileUnit, setFileUnit] = useState('GB')
  const [speed, setSpeed] = useState('100')
  const [speedUnit, setSpeedUnit] = useState('Mbps')

  const fileUnitBits: Record<string, number> = { MB: 8e6, GB: 8e9, TB: 8e12 }
  const speedUnitBits: Record<string, number> = { Kbps: 1e3, Mbps: 1e6, Gbps: 1e9 }

  const totalBits = (parseFloat(fileSize) || 0) * fileUnitBits[fileUnit]
  const bitsPerSec = (parseFloat(speed) || 0) * speedUnitBits[speedUnit]
  const seconds = bitsPerSec > 0 ? totalBits / bitsPerSec : 0

  const formatTime = (s: number) => {
    if (s < 60) return `${s.toFixed(1)} sec`
    if (s < 3600) return `${(s / 60).toFixed(1)} min`
    if (s < 86400) return `${(s / 3600).toFixed(2)} hr`
    return `${(s / 86400).toFixed(2)} days`
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Wifi className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">File Size</label>
            <input type="number" value={fileSize} onChange={(e) => setFileSize(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Size Unit</label>
            <select value={fileUnit} onChange={(e) => setFileUnit(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="MB">MB</option>
              <option value="GB">GB</option>
              <option value="TB">TB</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Connection Speed</label>
            <input type="number" value={speed} onChange={(e) => setSpeed(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Speed Unit</label>
            <select value={speedUnit} onChange={(e) => setSpeedUnit(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
              <option value="Kbps">Kbps</option>
              <option value="Mbps">Mbps</option>
              <option value="Gbps">Gbps</option>
            </select>
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-6 text-center">
          <p className="text-xs text-[#888888]">Estimated Transfer Time</p>
          <p className="text-3xl font-light text-[#4f46e5]">{formatTime(seconds)}</p>
        </div>
      </div>
    </div>
  )
}
