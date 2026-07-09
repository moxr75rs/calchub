import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Command, X, Calculator, Menu } from 'lucide-react'
import { searchCalculators, calculators } from '@/data/calculators'
import { categories } from '@/data/categories'

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = query.length > 0 ? searchCalculators(query).slice(0, 8) : []

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === 'Escape') {
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [searchOpen])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleResultClick = (slug: string) => {
    navigate(`/calculator/${slug}`)
    setSearchOpen(false)
    setQuery('')
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-[#1a1a1a]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <Calculator className="w-6 h-6 text-[#4f46e5] group-hover:text-[#7c3aed] transition-colors" />
              <span className="text-lg font-medium tracking-tight">CalcHub</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm text-[#888888] hover:text-[#f0f0f0] transition-colors">Home</Link>
              <div className="relative group">
                <button className="text-sm text-[#888888] hover:text-[#f0f0f0] transition-colors flex items-center gap-1">
                  Categories
                </button>
                <div className="absolute top-full left-0 mt-2 w-56 bg-[#111111] border border-[#1a1a1a] rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}`}
                      className="block px-4 py-2.5 text-sm text-[#888888] hover:text-[#f0f0f0] hover:bg-[#1a1a1a] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link to="/calculator/scientific-calculator" className="text-sm text-[#888888] hover:text-[#f0f0f0] transition-colors">Scientific</Link>
              <Link to="/about" className="text-sm text-[#888888] hover:text-[#f0f0f0] transition-colors">About</Link>
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 text-sm text-[#888888] bg-[#111111] border border-[#1a1a1a] rounded-md hover:border-[#444444] transition-colors"
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 text-xs text-[#666] bg-[#1a1a1a] rounded">
                  <Command className="w-3 h-3" />
                  <span>K</span>
                </kbd>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-[#888888] hover:text-[#f0f0f0] transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#1a1a1a] bg-[#050505]">
            <div className="px-4 py-4 space-y-3">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#888888] hover:text-[#f0f0f0]">Home</Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-[#888888] hover:text-[#f0f0f0]"
                >
                  {cat.name}
                </Link>
              ))}
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-[#888888] hover:text-[#f0f0f0]">About</Link>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
          <div
            ref={searchRef}
            className="relative w-full max-w-xl bg-[#111111] border border-[#1a1a1a] rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#1a1a1a]">
              <Search className="w-5 h-5 text-[#888888]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 200+ calculators..."
                className="flex-1 bg-transparent text-sm text-[#f0f0f0] placeholder:text-[#666] outline-none"
              />
              {query && (
                <button onClick={() => setQuery('')} className="text-[#888888] hover:text-[#f0f0f0]">
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex px-2 py-0.5 text-xs text-[#666] bg-[#1a1a1a] rounded">ESC</kbd>
            </div>

            <div className="max-h-[50vh] overflow-y-auto">
              {query.length === 0 ? (
                <div className="p-4">
                  <p className="text-xs text-[#666] mb-3">Popular Tools</p>
                  {calculators.slice(0, 6).map((calc) => (
                    <button
                      key={calc.slug}
                      onClick={() => handleResultClick(calc.slug)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-[#1a1a1a] transition-colors"
                    >
                      <Calculator className="w-4 h-4 text-[#4f46e5]" />
                      <div>
                        <p className="text-sm text-[#f0f0f0]">{calc.name}</p>
                        <p className="text-xs text-[#888888]">{calc.description.slice(0, 50)}...</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : results.length > 0 ? (
                <div className="p-2">
                  {results.map((calc) => (
                    <button
                      key={calc.slug}
                      onClick={() => handleResultClick(calc.slug)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-[#1a1a1a] transition-colors"
                    >
                      <Calculator className="w-4 h-4 text-[#4f46e5]" />
                      <div>
                        <p className="text-sm text-[#f0f0f0]">{calc.name}</p>
                        <p className="text-xs text-[#888888]">{calc.description.slice(0, 60)}...</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-[#888888]">
                  <p className="text-sm">No calculators found for &quot;{query}&quot;</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
