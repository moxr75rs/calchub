import { Link } from 'react-router-dom'
import { DollarSign, Heart, Sigma, Calculator, ArrowRight } from 'lucide-react'
import { categories } from '@/data/categories'
import { getCalculatorsByCategory } from '@/data/calculators'

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  Sigma: <Sigma className="w-8 h-8" />,
  Calculator: <Calculator className="w-8 h-8" />,
}

const colorMap: Record<string, string> = {
  financial: 'text-emerald-400 hover:text-emerald-300 border-emerald-500/20 hover:border-emerald-500/40',
  'fitness-health': 'text-rose-400 hover:text-rose-300 border-rose-500/20 hover:border-rose-500/40',
  math: 'text-amber-400 hover:text-amber-300 border-amber-500/20 hover:border-amber-500/40',
  other: 'text-sky-400 hover:text-sky-300 border-sky-500/20 hover:border-sky-500/40',
}

const bgMap: Record<string, string> = {
  financial: 'from-emerald-500/5 to-emerald-500/0',
  'fitness-health': 'from-rose-500/5 to-rose-500/0',
  math: 'from-amber-500/5 to-amber-500/0',
  other: 'from-sky-500/5 to-sky-500/0',
}

export default function CategoryGrid() {
  return (
    <section id="categories" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#f0f0f0] mb-4">
          Browse by Category
        </h2>
        <p className="text-[#888888] max-w-lg mx-auto">
          Find the perfect calculator organized into intuitive categories
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat) => {
          const calcs = getCalculatorsByCategory(cat.slug)
          return (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className={`group relative block p-8 bg-gradient-to-br ${bgMap[cat.slug]} bg-[#111111] border rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${colorMap[cat.slug]}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-[#1a1a1a] border border-[#222]">
                  {iconMap[cat.icon]}
                </div>
                <span className="text-xs text-[#666] bg-[#1a1a1a] px-2 py-1 rounded-full">
                  {calcs.length} tools
                </span>
              </div>
              <h3 className="text-xl font-medium text-[#f0f0f0] mb-2">{cat.name}</h3>
              <p className="text-sm text-[#888888] mb-4 leading-relaxed">{cat.description}</p>
              <div className="flex items-center gap-2 text-sm font-medium">
                <span>Explore</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
