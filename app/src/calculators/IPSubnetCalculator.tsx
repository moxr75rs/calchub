import { useState } from 'react'
import { Network } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

const ipToInt = (ip: string) => {
  const parts = ip.split('.').map(Number)
  if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255)) return null
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0
}
const intToIp = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.')

export default function IPSubnetCalculator({ calculator }: Props) {
  const [ip, setIp] = useState('192.168.1.10')
  const [cidr, setCidr] = useState('24')

  const calculate = () => {
    const ipInt = ipToInt(ip)
    const bits = parseInt(cidr)
    if (ipInt === null || isNaN(bits) || bits < 0 || bits > 32) return null

    const maskInt = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0
    const network = (ipInt & maskInt) >>> 0
    const broadcast = (network | (~maskInt >>> 0)) >>> 0
    const totalHosts = Math.pow(2, 32 - bits)
    const usableHosts = bits >= 31 ? totalHosts : Math.max(0, totalHosts - 2)
    const firstHost = bits >= 31 ? network : network + 1
    const lastHost = bits >= 31 ? broadcast : broadcast - 1

    return {
      mask: intToIp(maskInt),
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      firstHost: intToIp(firstHost >>> 0),
      lastHost: intToIp(lastHost >>> 0),
      usableHosts,
      totalHosts,
    }
  }

  const result = calculate()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Network className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">IP Address</label>
            <input value={ip} onChange={(e) => setIp(e.target.value)} placeholder="192.168.1.10"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">CIDR Prefix (/bits)</label>
            <input type="number" value={cidr} onChange={(e) => setCidr(e.target.value)} min="0" max="32"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        {result ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Subnet Mask</p>
              <p className="text-lg font-light text-[#4f46e5] mono">{result.mask}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Network Address</p>
              <p className="text-lg font-light text-[#f0f0f0] mono">{result.network}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Broadcast Address</p>
              <p className="text-lg font-light text-[#f0f0f0] mono">{result.broadcast}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">First Usable Host</p>
              <p className="text-lg font-light text-[#7c3aed] mono">{result.firstHost}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Last Usable Host</p>
              <p className="text-lg font-light text-[#7c3aed] mono">{result.lastHost}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Usable Hosts</p>
              <p className="text-lg font-light text-[#22c55e]">{result.usableHosts.toLocaleString()}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-red-400">Enter a valid IPv4 address and CIDR prefix.</p>
        )}
      </div>
    </div>
  )
}
