import { Link } from 'react-router-dom'
import { Calculator, Home } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#1a1a1a] border border-[#222] flex items-center justify-center">
        <Calculator className="w-12 h-12 text-[#4f46e5]" />
      </div>
      <h1 className="text-6xl sm:text-8xl font-light text-[#4f46e5] mb-4">404</h1>
      <h2 className="text-2xl font-light text-[#f0f0f0] mb-4">Page Not Found</h2>
      <p className="text-[#888888] max-w-md mx-auto mb-8">
        The calculator or page you are looking for does not exist. It may have been moved or removed.
      </p>
      <div className="flex items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#4f46e5] text-white text-sm font-medium rounded-lg hover:bg-[#4338ca] transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/category/financial"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-[#f0f0f0] text-sm font-medium rounded-lg border border-[#1a1a1a] hover:border-[#444444] transition-colors"
        >
          Browse Calculators
        </Link>
      </div>
    </div>
  )
}
