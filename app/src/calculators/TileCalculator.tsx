import { useState } from 'react'
import { Grid3x3 } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

export default function TileCalculator({ calculator }: Props) {
  const [roomLength, setRoomLength] = useState('12')
  const [roomWidth, setRoomWidth] = useState('10')
  const [tileLength, setTileLength] = useState('12')
  const [tileWidth, setTileWidth] = useState('12')
  const [wastePct, setWastePct] = useState('10')
  const [pricePerTile, setPricePerTile] = useState('')

  const roomArea = (parseFloat(roomLength) || 0) * (parseFloat(roomWidth) || 0)
  const tileAreaSqIn = (parseFloat(tileLength) || 1) * (parseFloat(tileWidth) || 1)
  const tileAreaSqFt = tileAreaSqIn / 144
  const tilesNeeded = tileAreaSqFt > 0 ? roomArea / tileAreaSqFt : 0
  const withWaste = tilesNeeded * (1 + (parseFloat(wastePct) || 0) / 100)
  const totalCost = Math.ceil(withWaste) * (parseFloat(pricePerTile) || 0)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <Grid3x3 className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Room Dimensions (ft)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Length</label>
            <input type="number" value={roomLength} onChange={(e) => setRoomLength(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Width</label>
            <input type="number" value={roomWidth} onChange={(e) => setRoomWidth(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <h3 className="text-sm font-medium text-[#f0f0f0] mb-3">Tile Size (in)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm text-[#888888] mb-2">Length</label>
            <input type="number" value={tileLength} onChange={(e) => setTileLength(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Width</label>
            <input type="number" value={tileWidth} onChange={(e) => setTileWidth(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Waste (%)</label>
            <input type="number" value={wastePct} onChange={(e) => setWastePct(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-[#888888] mb-2">Price / Tile ($)</label>
            <input type="number" value={pricePerTile} onChange={(e) => setPricePerTile(e.target.value)} placeholder="0.00"
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Room Area</p>
            <p className="text-xl font-light text-[#f0f0f0]">{roomArea.toFixed(1)} sq ft</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Tiles Needed (with waste)</p>
            <p className="text-xl font-light text-[#4f46e5]">{Math.ceil(withWaste)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Estimated Cost</p>
            <p className="text-xl font-light text-[#22c55e]">${totalCost.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
