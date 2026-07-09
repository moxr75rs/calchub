import { Link } from 'react-router-dom'
import { Calculator, Target, Users, Globe } from 'lucide-react'
import { calculators } from '@/data/calculators'
import { categories } from '@/data/categories'

export default function AboutPage() {
  return (
    <div className="page-enter-active">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#4f46e5]/10 text-[#4f46e5] text-xs font-medium rounded-full mb-6">
            <Calculator className="w-3 h-3" />
            About CalcHub
          </div>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#f0f0f0] mb-4">
            Making Math Accessible
          </h1>
          <p className="text-[#888888] max-w-2xl mx-auto text-lg leading-relaxed">
            CalcHub is a comprehensive collection of free online calculators designed to help you make 
            quick, accurate calculations in every area of life.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 text-center">
            <Calculator className="w-8 h-8 text-[#4f46e5] mx-auto mb-3" />
            <p className="text-2xl font-light text-[#f0f0f0]">{calculators.length}+</p>
            <p className="text-xs text-[#888888]">Calculators</p>
          </div>
          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 text-center">
            <Target className="w-8 h-8 text-[#7c3aed] mx-auto mb-3" />
            <p className="text-2xl font-light text-[#f0f0f0]">{categories.length}</p>
            <p className="text-xs text-[#888888]">Categories</p>
          </div>
          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 text-center">
            <Users className="w-8 h-8 text-[#06b6d4] mx-auto mb-3" />
            <p className="text-2xl font-light text-[#f0f0f0]">100%</p>
            <p className="text-xs text-[#888888]">Free Forever</p>
          </div>
          <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-6 text-center">
            <Globe className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <p className="text-2xl font-light text-[#f0f0f0]">0</p>
            <p className="text-xs text-[#888888]">Registration Needed</p>
          </div>
        </div>

        {/* Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-2xl font-light text-[#f0f0f0] mb-4">Our Mission</h2>
            <p className="text-[#888888] leading-relaxed mb-4">
              We believe that everyone should have access to powerful calculation tools without barriers. 
              Whether you are planning your finances, working on a science project, or just need to 
              split a bill, CalcHub provides the tools you need — completely free.
            </p>
            <p className="text-[#888888] leading-relaxed">
              Our calculators are designed with precision and usability in mind. Each tool is carefully 
              crafted to provide accurate results with an intuitive interface that works on any device.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-light text-[#f0f0f0] mb-4">What We Offer</h2>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.slug} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#4f46e5] mt-2 flex-shrink-0" />
                  <div>
                    <Link to={`/category/${cat.slug}`} className="text-sm font-medium text-[#f0f0f0] hover:text-[#4f46e5] transition-colors">
                      {cat.name}
                    </Link>
                    <p className="text-xs text-[#888888]">{cat.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Privacy Note */}
        <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8 text-center">
          <h2 className="text-xl font-light text-[#f0f0f0] mb-3">Your Privacy Matters</h2>
          <p className="text-sm text-[#888888] max-w-lg mx-auto mb-6">
            All calculations are performed locally in your browser. We never collect, store, or 
            transmit any of your data. Your calculations are completely private.
          </p>
          <Link
            to="/privacy"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#4f46e5] text-white text-sm font-medium rounded-lg hover:bg-[#4338ca] transition-colors"
          >
            Read Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  )
}
