import { DollarSign, Heart, Sigma, Calculator } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const categoryIconMap: Record<string, LucideIcon> = {
  financial: DollarSign,
  'fitness-health': Heart,
  math: Sigma,
  other: Calculator,
}

export const categoryColorMap: Record<string, { bg: string; border: string; text: string }> = {
  financial: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400' },
  'fitness-health': { bg: 'bg-rose-500/10', border: 'border-rose-500/20', text: 'text-rose-400' },
  math: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400' },
  other: { bg: 'bg-sky-500/10', border: 'border-sky-500/20', text: 'text-sky-400' },
}

export const categoryBgMap: Record<string, string> = {
  financial: 'bg-emerald-500/5',
  'fitness-health': 'bg-rose-500/5',
  math: 'bg-amber-500/5',
  other: 'bg-sky-500/5',
}
