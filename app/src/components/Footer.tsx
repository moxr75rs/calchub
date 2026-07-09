import { Link } from 'react-router-dom'
import { Calculator, Github, Twitter, Mail } from 'lucide-react'
import { categories } from '@/data/categories'
import { getCalculatorsByCategory } from '@/data/calculators'

export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-[#050505]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Calculator className="w-6 h-6 text-[#4f46e5]" />
              <span className="text-lg font-medium">CalcHub</span>
            </Link>
            <p className="text-sm text-[#888888] mb-6 max-w-sm leading-relaxed">
              Free online calculators for mathematics, finance, fitness, health, and everyday needs. 
              Fast, accurate, and completely free to use.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#888888] hover:text-[#f0f0f0] transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#888888] hover:text-[#f0f0f0] transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#888888] hover:text-[#f0f0f0] transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Category Links */}
          {categories.map((cat) => {
            const calcs = getCalculatorsByCategory(cat.slug).slice(0, 6)
            return (
              <div key={cat.slug}>
                <h3 className="text-sm font-medium mb-4 text-[#f0f0f0]">{cat.name}</h3>
                <ul className="space-y-2.5">
                  {calcs.map((calc) => (
                    <li key={calc.slug}>
                      <Link
                        to={`/calculator/${calc.slug}`}
                        className="text-sm text-[#888888] hover:text-[#f0f0f0] transition-colors"
                      >
                        {calc.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to={`/category/${cat.slug}`}
                      className="text-sm text-[#4f46e5] hover:text-[#7c3aed] transition-colors"
                    >
                      View All →
                    </Link>
                  </li>
                </ul>
              </div>
            )
          })}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#666]">
            &copy; {new Date().getFullYear()} CalcHub. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="text-xs text-[#888888] hover:text-[#f0f0f0] transition-colors">About</Link>
            <Link to="/sitemap" className="text-xs text-[#888888] hover:text-[#f0f0f0] transition-colors">Sitemap</Link>
            <Link to="/privacy" className="text-xs text-[#888888] hover:text-[#f0f0f0] transition-colors">Privacy</Link>
            <Link to="/terms" className="text-xs text-[#888888] hover:text-[#f0f0f0] transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
