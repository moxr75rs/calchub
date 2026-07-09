import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Calculator } from '@/types'

interface CalculatorCardProps {
  calculator: Calculator
  compact?: boolean
}

export default function CalculatorCard({ calculator, compact = false }: CalculatorCardProps) {
  return (
    <Link
      to={`/calculator/${calculator.slug}`}
      className={`group block bg-[#111111] border border-[#1a1a1a] rounded-2xl hover:border-[#4f46e5]/30 transition-all duration-300 ${
        compact ? 'p-4' : 'p-6'
      } hover:shadow-[0_0_30px_rgba(79,70,229,0.08)] hover:-translate-y-0.5`}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className={`font-medium text-[#f0f0f0] group-hover:text-gradient transition-all duration-300 ${
          compact ? 'text-sm' : 'text-base'
        }`}>
          {calculator.name}
        </h3>
        <ArrowRight className="w-4 h-4 text-[#444444] group-hover:text-[#4f46e5] transition-all duration-300 group-hover:translate-x-0.5 flex-shrink-0 mt-0.5" />
      </div>
      {!compact && (
        <p className="text-sm text-[#888888] leading-relaxed line-clamp-2">{calculator.description}</p>
      )}
      {calculator.formula && (
        <div className="mt-3 inline-block">
          <span className="mono text-xs text-[#666] bg-[#1a1a1a] px-2 py-1 rounded">
            {calculator.formula.length > 30 ? calculator.formula.slice(0, 30) + '...' : calculator.formula}
          </span>
        </div>
      )}
    </Link>
  )
}
