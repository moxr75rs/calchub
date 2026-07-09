import { Link } from 'react-router-dom'
import { Map, ArrowRight } from 'lucide-react'
import { categories } from '@/data/categories'
import { getCalculatorsByCategory } from '@/data/calculators'
import { calculators } from '@/data/calculators'

export default function SitemapPage() {
  return (
    <div className="page-enter-active">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <Map className="w-10 h-10 text-[#4f46e5] mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#f0f0f0] mb-4">
            Sitemap
          </h1>
          <p className="text-[#888888] max-w-2xl mx-auto text-lg leading-relaxed">
            A complete overview of every page on CalcHub — {calculators.length}+ calculators across{' '}
            {categories.length} categories.
          </p>
        </div>

        {/* Main Pages */}
        <div className="mb-16">
          <h2 className="text-sm font-medium tracking-wide uppercase text-[#4f46e5] mb-6">
            Main Pages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About Us' },
              { to: '/privacy', label: 'Privacy Policy' },
              { to: '/terms', label: 'Terms of Use' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-center justify-between bg-[#111111] border border-[#1a1a1a] rounded-xl px-5 py-4 hover:border-[#4f46e5]/40 transition-colors"
              >
                <span className="text-sm text-[#f0f0f0]">{link.label}</span>
                <ArrowRight className="w-4 h-4 text-[#666] group-hover:text-[#4f46e5] group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        </div>

        {/* Categories + Calculators */}
        <div className="space-y-14">
          {categories.map((cat) => {
            const calcs = getCalculatorsByCategory(cat.slug)
            return (
              <div key={cat.slug}>
                <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-[#1a1a1a]">
                  <div>
                    <h2 className="text-xl font-medium text-[#f0f0f0]">{cat.name}</h2>
                    <p className="text-xs text-[#888888] mt-1">{cat.description}</p>
                  </div>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-xs text-[#4f46e5] hover:text-[#7c3aed] transition-colors whitespace-nowrap ml-4"
                  >
                    View category →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-2.5">
                  {calcs.map((calc) => (
                    <Link
                      key={calc.slug}
                      to={`/calculator/${calc.slug}`}
                      className="text-sm text-[#888888] hover:text-[#4f46e5] transition-colors truncate"
                    >
                      {calc.name}
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
