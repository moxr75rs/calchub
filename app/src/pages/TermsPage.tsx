import { FileText } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="page-enter-active">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <FileText className="w-10 h-10 text-[#4f46e5] mx-auto mb-4" />
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-[#f0f0f0] mb-4">
            Terms of Use
          </h1>
          <p className="text-[#888888]">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">1. Acceptance of Terms</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              By accessing and using CalcHub, you accept and agree to be bound by these Terms of Use. 
              If you do not agree to these terms, please do not use our website or services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">2. Use of Calculators</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              All calculators on CalcHub are provided free of charge for personal, educational, and 
              commercial use. You may use the results from our calculators for any lawful purpose. 
              However, the results are provided for informational purposes only and should not be 
              considered professional advice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">3. Disclaimer of Warranties</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              CalcHub provides all calculators and content &quot;as is&quot; without any warranty of any kind, 
              either express or implied. While we strive for accuracy, we do not guarantee that the 
              results from our calculators are correct, complete, or reliable. You should verify 
              important calculations independently.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">4. Limitation of Liability</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              In no event shall CalcHub be liable for any direct, indirect, incidental, special, 
              or consequential damages arising out of or in connection with your use of the website 
              or calculators. This includes, but is not limited to, damages for loss of profits, 
              goodwill, data, or other intangible losses.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">5. Financial and Medical Disclaimer</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              Financial calculators (including mortgage, tax, and investment calculators) provide 
              estimates only and should not replace professional financial advice. Health calculators 
              (including BMI, calorie, and body fat calculators) are for informational purposes only 
              and should not replace medical advice from qualified healthcare professionals.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">6. Intellectual Property</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              All content on CalcHub, including but not limited to text, graphics, logos, and code, 
              is the property of CalcHub and is protected by copyright and other intellectual property 
              laws. You may not reproduce, modify, distribute, or republish any content without our 
              prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">7. Changes to Terms</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be effective 
              immediately upon posting to this page. Your continued use of CalcHub after any changes 
              constitutes acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">8. Contact</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              If you have any questions about these Terms of Use, please contact us at 
              terms@calchub.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
