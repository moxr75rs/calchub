import { Shield } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="page-enter-active">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <Shield className="w-10 h-10 text-[#4f46e5] mx-auto mb-4" />
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-[#f0f0f0] mb-4">
            Privacy Policy
          </h1>
          <p className="text-[#888888]">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">1. Information We Do Not Collect</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              CalcHub is designed with privacy as a core principle. We do not collect any personal 
              information. All calculations are performed entirely within your web browser. No data 
              you enter into any calculator is ever transmitted to our servers or stored by us.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">2. Local Processing</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              Every calculator on this website runs entirely in your browser using JavaScript. 
              Your financial data, health metrics, mathematical inputs, and any other information 
              you enter never leaves your device. This means you can use our calculators with 
              complete confidence that your data remains private.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">3. Cookies</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              We do not use tracking cookies. We may use essential cookies that are strictly 
              necessary for the website to function properly (such as remembering your display 
              preferences). These cookies do not collect any personal information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">4. Analytics</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              We may use privacy-focused analytics tools that collect anonymous, aggregated data 
              about website usage. This data does not identify individual users and is used solely 
              to improve our calculator offerings and user experience.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">5. Third-Party Links</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              Our website may contain links to external sites. We are not responsible for the 
              privacy practices or content of these third-party websites. We encourage you to 
              review the privacy policies of any external sites you visit.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">6. Changes to This Policy</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              We may update this privacy policy from time to time. Any changes will be posted on 
              this page with an updated revision date. We encourage you to review this policy 
              periodically.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#f0f0f0] mb-3">7. Contact Us</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              If you have any questions about this privacy policy or our privacy practices, 
              please contact us at privacy@calchub.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
