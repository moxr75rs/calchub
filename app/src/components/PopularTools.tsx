import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, ArrowRight } from 'lucide-react'
import { getPopularCalculators } from '@/data/calculators'

export default function PopularTools() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.2 }
    )

    if (titleRef.current) observer.observe(titleRef.current)
    return () => observer.disconnect()
  }, [])

  const popular = getPopularCalculators()

  return (
    <section ref={sectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="flex items-center justify-between mb-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-[#4f46e5]" />
            <span className="text-xs text-[#4f46e5] font-medium uppercase tracking-wider">Trending</span>
          </div>
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl font-light tracking-tight text-[#f0f0f0] opacity-0 translate-y-4 transition-all duration-700 ease-out"
            style={{ transitionDelay: '100ms' }}
          >
            Popular Right Now
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {popular.map((calc, i) => (
          <Link
            key={calc.slug}
            to={`/calculator/${calc.slug}`}
            className="group block bg-[#111111] border border-[#1a1a1a] rounded-xl p-5 hover:border-[#4f46e5]/30 hover:shadow-[0_0_20px_rgba(79,70,229,0.06)] transition-all duration-300 hover:-translate-y-0.5"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-sm font-medium text-[#f0f0f0] group-hover:text-[#4f46e5] transition-colors">
                {calc.name}
              </h3>
              <ArrowRight className="w-4 h-4 text-[#444444] group-hover:text-[#4f46e5] transition-all group-hover:translate-x-0.5" />
            </div>
            <p className="text-xs text-[#888888] leading-relaxed line-clamp-2">{calc.description}</p>
            {calc.formula && (
              <div className="mt-3">
                <span className="mono text-[10px] text-[#555] bg-[#1a1a1a] px-2 py-0.5 rounded">
                  {calc.formula}
                </span>
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  )
}
