import { useState } from 'react'
import { MapPin, Plus, Trash2 } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }
interface Trip { id: number; label: string; miles: string }

export default function MileageCalculator({ calculator }: Props) {
  const [rate, setRate] = useState('0.67')
  const [trips, setTrips] = useState<Trip[]>([{ id: 1, label: 'Client visit', miles: '42' }])

  const addTrip = () => setTrips([...trips, { id: Date.now(), label: '', miles: '' }])
  const removeTrip = (id: number) => setTrips(trips.filter((t) => t.id !== id))
  const updateTrip = (id: number, field: keyof Trip, value: string) =>
    setTrips(trips.map((t) => (t.id === id ? { ...t, [field]: value } : t)))

  const totalMiles = trips.reduce((sum, t) => sum + (parseFloat(t.miles) || 0), 0)
  const reimbursement = totalMiles * (parseFloat(rate) || 0)

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <MapPin className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.description}</p>
          </div>
        </div>

        <div className="mb-4 max-w-xs">
          <label className="block text-sm text-[#888888] mb-2">Reimbursement Rate ($/mile)</label>
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} step="0.01"
            className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none" />
        </div>

        <div className="space-y-3 mb-4">
          {trips.map((t) => (
            <div key={t.id} className="grid grid-cols-12 gap-2 items-center">
              <input value={t.label} onChange={(e) => updateTrip(t.id, 'label', e.target.value)} placeholder="Trip description"
                className="col-span-7 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <input type="number" value={t.miles} onChange={(e) => updateTrip(t.id, 'miles', e.target.value)} placeholder="Miles"
                className="col-span-4 px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-[#f0f0f0] placeholder:text-[#666] text-sm focus:border-[#4f46e5] focus:outline-none" />
              <button onClick={() => removeTrip(t.id)} className="col-span-1 flex justify-center text-[#888888] hover:text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <button onClick={addTrip} className="flex items-center gap-2 text-sm text-[#4f46e5] hover:underline mb-6">
          <Plus className="w-4 h-4" /> Add Trip
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total Miles</p>
            <p className="text-xl font-light text-[#4f46e5]">{totalMiles.toFixed(1)}</p>
          </div>
          <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
            <p className="text-xs text-[#888888]">Total Reimbursement</p>
            <p className="text-xl font-light text-[#22c55e]">${reimbursement.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
