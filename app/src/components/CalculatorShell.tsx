import { useState } from 'react'
import { Calculator, BookOpen, Lightbulb } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'
import CircularTextCarousel from './CircularTextCarousel'

interface CalculatorShellProps {
  calculator: CalculatorType
}

export default function CalculatorShell({ calculator }: CalculatorShellProps) {
  const [activeTab, setActiveTab] = useState<'formula' | 'tips'>('formula')

  const carouselItems = calculator.tags?.map(t => t.toUpperCase()) || [
    calculator.name.split(' ')[0].toUpperCase(),
    'CALCULATE',
    'COMPUTE',
    'RESULT',
    'ANALYZE',
    'PRECISION',
    'FORMULA',
    'MATH',
  ]

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative overflow-hidden bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="absolute top-4 right-4 opacity-30">
          <CircularTextCarousel items={carouselItems} size={200} />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
              <Calculator className="w-5 h-5 text-[#4f46e5]" />
            </div>
            <span className="text-xs text-[#888888] uppercase tracking-wider">{calculator.category.replace('-', ' & ')}</span>
          </div>
          <h2 className="text-3xl font-light text-[#f0f0f0] mb-2">{calculator.name}</h2>
          <p className="text-[#888888] max-w-lg">{calculator.description}</p>
        </div>
      </div>

      {/* Coming Soon */}
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-12 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#1a1a1a] border border-[#222] flex items-center justify-center">
          <Calculator className="w-10 h-10 text-[#4f46e5]" />
        </div>
        <h3 className="text-xl font-medium text-[#f0f0f0] mb-2">Coming Soon</h3>
        <p className="text-sm text-[#888888] max-w-md mx-auto mb-6">
          We are working on bringing you a fully interactive {calculator.name.toLowerCase()}. 
          Check back soon for the complete implementation with step-by-step calculations.
        </p>
        {calculator.formula && (
          <div className="inline-block">
            <span className="mono text-sm text-[#4f46e5] bg-[#4f46e5]/10 px-4 py-2 rounded-lg">
              Formula: {calculator.formula}
            </span>
          </div>
        )}
      </div>

      {/* Info Tabs */}
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl overflow-hidden">
        <div className="flex border-b border-[#1a1a1a]">
          <button
            onClick={() => setActiveTab('formula')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'formula'
                ? 'text-[#4f46e5] border-[#4f46e5]'
                : 'text-[#888888] border-transparent hover:text-[#f0f0f0]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Formula
          </button>
          <button
            onClick={() => setActiveTab('tips')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'tips'
                ? 'text-[#4f46e5] border-[#4f46e5]'
                : 'text-[#888888] border-transparent hover:text-[#f0f0f0]'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            How to Use
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'formula' ? (
            <div>
              <h4 className="text-sm font-medium text-[#f0f0f0] mb-3">Formula</h4>
              {calculator.formula ? (
                <div className="mono text-base text-[#4f46e5] bg-[#1a1a1a] p-4 rounded-lg">
                  {calculator.formula}
                </div>
              ) : (
                <p className="text-sm text-[#888888]">
                  The formula for {calculator.name} will be available once the calculator is fully implemented.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-[#f0f0f0] mb-3">How to Use the {calculator.name}</h4>
              <ol className="space-y-2.5">
                <li className="flex items-start gap-3 text-sm text-[#888888]">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center text-xs font-medium">1</span>
                  Enter the required input values in the fields above
                </li>
                <li className="flex items-start gap-3 text-sm text-[#888888]">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center text-xs font-medium">2</span>
                  Adjust any optional parameters as needed
                </li>
                <li className="flex items-start gap-3 text-sm text-[#888888]">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center text-xs font-medium">3</span>
                  View the calculated results and detailed breakdown
                </li>
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
