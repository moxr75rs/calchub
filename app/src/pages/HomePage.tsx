import FluidHero from '@/components/FluidHero'
import CategoryGrid from '@/components/CategoryGrid'
import PopularTools from '@/components/PopularTools'
import { Link } from 'react-router-dom'
import { calculators } from '@/data/calculators'
import { Sparkles, Zap, Shield } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="page-enter-active">
      <FluidHero />

      {/* Stats Bar */}
      <div className="border-y border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-light text-[#4f46e5]">{calculators.length}+</p>
              <p className="text-xs text-[#888888] mt-1">Free Calculators</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-light text-[#7c3aed]">4</p>
              <p className="text-xs text-[#888888] mt-1">Categories</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-light text-[#06b6d4]">100%</p>
              <p className="text-xs text-[#888888] mt-1">Free to Use</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-light text-[#4f46e5]">0</p>
              <p className="text-xs text-[#888888] mt-1">Registration Required</p>
            </div>
          </div>
        </div>
      </div>

      <CategoryGrid />
      <PopularTools />

      {/* Features Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#f0f0f0] mb-4">
            Why Choose CalcHub
          </h2>
          <p className="text-[#888888] max-w-lg mx-auto">
            Designed for accuracy, speed, and ease of use
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-[#4f46e5]/10 border border-[#4f46e5]/20 flex items-center justify-center mb-5">
              <Sparkles className="w-6 h-6 text-[#4f46e5]" />
            </div>
            <h3 className="text-lg font-medium text-[#f0f0f0] mb-2">Precision Engineered</h3>
            <p className="text-sm text-[#888888] leading-relaxed">
              Every calculator is built with carefully validated formulas and tested against known benchmarks for accuracy.
            </p>
          </div>

          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-[#7c3aed]/10 border border-[#7c3aed]/20 flex items-center justify-center mb-5">
              <Zap className="w-6 h-6 text-[#7c3aed]" />
            </div>
            <h3 className="text-lg font-medium text-[#f0f0f0] mb-2">Instant Results</h3>
            <p className="text-sm text-[#888888] leading-relaxed">
              Get answers in real-time as you type. No page reloads, no waiting — just fast, responsive calculations.
            </p>
          </div>

          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-[#06b6d4]/10 border border-[#06b6d4]/20 flex items-center justify-center mb-5">
              <Shield className="w-6 h-6 text-[#06b6d4]" />
            </div>
            <h3 className="text-lg font-medium text-[#f0f0f0] mb-2">Private & Secure</h3>
            <p className="text-sm text-[#888888] leading-relaxed">
              All calculations happen in your browser. No data is sent to any server — your information stays private.
            </p>
          </div>
        </div>
      </section>

      {/* All Tools CTA */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-gradient-to-r from-[#4f46e5]/10 via-[#7c3aed]/10 to-[#06b6d4]/10 border border-[#4f46e5]/20 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-light text-[#f0f0f0] mb-4">
            Explore All {calculators.length}+ Calculators
          </h2>
          <p className="text-[#888888] max-w-lg mx-auto mb-8">
            From mortgage planning to scientific computation, find the tool you need in our comprehensive collection.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/category/financial"
              className="px-8 py-3 bg-[#4f46e5] text-white text-sm font-medium rounded-lg hover:bg-[#4338ca] transition-colors"
            >
              Financial Tools
            </Link>
            <Link
              to="/category/math"
              className="px-8 py-3 bg-[#111111] text-[#f0f0f0] text-sm font-medium rounded-lg border border-[#1a1a1a] hover:border-[#444444] transition-colors"
            >
              Math Tools
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
