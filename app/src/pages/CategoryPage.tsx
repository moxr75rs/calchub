import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { categories } from '@/data/categories'
import { getCalculatorsByCategory } from '@/data/calculators'
import CalculatorCard from '@/components/CalculatorCard'
import { categoryColorMap, categoryIconMap } from '@/utils/categoryStyles'
import CircularTextCarousel from '@/components/CircularTextCarousel'

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const category = categories.find((c) => c.slug === slug)

  if (!category) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-2xl font-light text-[#f0f0f0] mb-4">Category Not Found</h1>
        <Link to="/" className="text-[#4f46e5] hover:underline">Back to Home</Link>
      </div>
    )
  }

  const calcs = getCalculatorsByCategory(category.slug)
  const Icon = categoryIconMap[category.slug]
  const colors = categoryColorMap[category.slug]

  return (
    <div className="page-enter-active">
      {/* Banner */}
      <div className={`relative overflow-hidden bg-[#111111] border-b border-[#1a1a1a]`}>
        <div className="absolute top-8 right-8 opacity-20 hidden lg:block">
          <CircularTextCarousel
            items={calcs.slice(0, 8).map(c => c.name.split(' ')[0].toUpperCase())}
            size={240}
          />
        </div>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-[#888888] hover:text-[#f0f0f0] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className={`p-3 rounded-xl ${colors.bg} ${colors.border} border`}>
              <Icon className={`w-7 h-7 ${colors.text}`} />
            </div>
            <span className="text-xs text-[#888888] uppercase tracking-wider">{calcs.length} Calculators</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#f0f0f0] mb-3">
            {category.name}
          </h1>
          <p className="text-[#888888] max-w-xl">{category.description}</p>
        </div>
      </div>

      {/* Calculator Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {calcs.map((calc) => (
            <CalculatorCard key={calc.slug} calculator={calc} />
          ))}
        </div>
      </div>

      {/* Explore Other Categories */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <h2 className="text-xl font-light text-[#f0f0f0] mb-6">Explore Other Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {categories
            .filter((c) => c.slug !== category.slug)
            .map((cat) => {
              const CatIcon = categoryIconMap[cat.slug]
              const catColors = categoryColorMap[cat.slug]
              const catCalcs = getCalculatorsByCategory(cat.slug)
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="flex items-center gap-4 p-5 bg-[#111111] border border-[#1a1a1a] rounded-xl hover:border-[#444444] transition-colors"
                >
                  <div className={`p-2.5 rounded-lg ${catColors.bg} ${catColors.border} border`}>
                    <CatIcon className={`w-5 h-5 ${catColors.text}`} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#f0f0f0]">{cat.name}</h3>
                    <p className="text-xs text-[#888888]">{catCalcs.length} tools</p>
                  </div>
                </Link>
              )
            })}
        </div>
      </div>
    </div>
  )
}
