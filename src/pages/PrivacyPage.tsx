import { useEffect } from 'react'

export function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="min-h-screen pt-28 pb-20 bg-ivory">
      <div className="container mx-auto px-6 md:px-12 text-charcoal">
        <h1 className="text-3xl md:text-4xl font-serif text-navy mb-2 text-center">Privacy Policy</h1>
        <p className="text-sm text-charcoal-light/90 mb-8 text-center">Effective Date: January 19, 2026</p>

        <section className="max-w-3xl mx-auto text-sm leading-relaxed text-charcoal">
          <div className="mb-6">
            <p className="mb-4">Pugsley Court Agents ("PCA", "we", "our", or "us") is committed to protecting personal information and respecting your right to privacy. This Privacy Policy explains how we collect, use, disclose, store, and protect personal information in the course of providing our services in Canada and internationally.</p>
            <p className="mb-0">By using our website or engaging our services, you consent to the practices described in this Policy.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">1. Who We Are</h3>
            <p className="mb-2">Pugsley Court Agents is a Canada-based legal support and process serving coordination company. We facilitate the service of legal documents and related court services within Canada and internationally, including in the United States, the United Kingdom, Ireland, Australia, and other jurisdictions.</p>
            <p className="mb-0">Our services are primarily directed toward:</p>
            <ul className="list-disc pl-6 mt-2 mb-0">
              <li>Law firms and legal professionals</li>
              <li>Government agencies</li>
              <li>Corporations</li>
              <li>Self-represented litigants</li>
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">2. Information We Collect</h3>
            <p className="mb-2">In the course of providing our services, we may collect the following categories of information:</p>
            <ul className="list-disc pl-6 mb-0">
              <li>Contact information (e.g., name, email address, phone number)</li>
              <li>Client and case information (e.g., party names, service addresses, court file details)</li>
              <li>Documents and legal materials submitted for service or filing</li>
              <li>Billing and payment information (e.g., billing address, invoice records)</li>
              <li>Communications between you and PCA</li>
              <li>Website usage data (non-identifying technical data collected via cookies or analytics tools)</li>
            </ul>
            <p className="mt-2 mb-0">We do not intentionally collect sensitive personal information beyond what is necessary to perform court-related services.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">3. How We Use Your Information</h3>
            <p className="mb-2">We use personal information for the following purposes:</p>
            <ul className="list-disc pl-6 mb-0">
              <li>Coordinating and completing the service of legal documents</li>
              <li>Communicating with clients regarding files, status updates, and instructions</li>
              <li>Preparing affidavits, certificates of service, invoices, and related records</li>
              <li>Submitting documents to courts or legal authorities where required</li>
              <li>Processing payments and maintaining accounting records</li>
              <li>Complying with legal, regulatory, and professional obligations</li>
              <li>Improving our internal systems, website functionality, and service quality</li>
            </ul>
            <p className="mt-2 mb-0">We do not sell, rent, or trade personal information.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">4. Disclosure of Information</h3>
            <p className="mb-2">We disclose personal information only as necessary to fulfill our services, including:</p>
            <ul className="list-disc pl-6 mb-0">
              <li>To third-party process servers or legal support providers retained to complete service or related tasks</li>
              <li>To courts, tribunals, or legal authorities where filing or proof of service is required</li>
              <li>To payment processors for secure transaction handling</li>
              <li>To regulatory or law enforcement authorities where disclosure is required by law, subpoena, or court order</li>
            </ul>
            <p className="mt-2 mb-0">Third-party contractors are required to handle personal information in a manner consistent with confidentiality and privacy obligations.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">5. International Data Transfers</h3>
            <p className="mb-0">Because PCA coordinates services outside Canada, personal information may be transferred to, stored in, or accessed from jurisdictions outside your country of residence, including the United States, the United Kingdom, Ireland, and Australia. These jurisdictions may have privacy laws that differ from those in Canada. PCA takes reasonable steps to ensure that personal information shared internationally is protected using contractual, technical, and organizational safeguards appropriate to the sensitivity of the information.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">6. Data Storage, Security &amp; Retention</h3>
            <p className="mb-2">We use reasonable administrative, technical, and physical safeguards to protect personal information, including:</p>
            <ul className="list-disc pl-6 mb-0">
              <li>Secure cloud-based storage with access controls</li>
              <li>Encryption of sensitive data in transit and, where appropriate, at rest</li>
              <li>Password-protected systems and multi-factor authentication</li>
              <li>Restricted access based on role and necessity</li>
            </ul>
            <p className="mt-2 mb-0">Personal information is retained only as long as necessary to fulfill service obligations, comply with legal requirements, and manage risk, after which it is securely deleted or anonymized.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">7. Legal Basis &amp; Your Rights</h3>
            <p className="mb-2">Canadian Residents</p>
            <ul className="list-disc pl-6 mb-0">
              <li>Request access to your personal information</li>
              <li>Request correction of inaccurate or incomplete information</li>
              <li>Withdraw consent, subject to legal and contractual limitations</li>
              <li>File a complaint with the Office of the Privacy Commissioner of Canada</li>
            </ul>
            <p className="mt-2 mb-0">International Users: Depending on your location, you may have additional rights under applicable privacy laws (such as the UK GDPR or EU GDPR), including rights to access, correction, erasure, or restriction of processing. PCA will respond to reasonable requests in accordance with applicable law.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">8. Cookies &amp; Website Analytics</h3>
            <p className="mb-2">Our website may use cookies and analytics tools (such as Google Analytics) to collect non-identifying technical information, including:</p>
            <ul className="list-disc pl-6 mb-0">
              <li>Pages visited</li>
              <li>Time spent on the site</li>
              <li>Browser type and general geographic region</li>
            </ul>
            <p className="mt-2 mb-0">You can control or disable cookies through your browser settings.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">9. Third-Party Websites</h3>
            <p className="mb-0">Our website may contain links to third-party websites. PCA is not responsible for the content, security, or privacy practices of external sites. We encourage users to review the privacy policies of any third-party websites they visit.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">10. Changes to This Privacy Policy</h3>
            <p className="mb-0">We may update this Privacy Policy from time to time. Changes will be reflected by an updated effective date. Continued use of our website or services after changes are posted constitutes acceptance of the revised policy.</p>
          </div>

          <div className="mt-8 p-4 bg-white rounded shadow-sm border border-stone">
            <strong>If you have questions regarding this Privacy Policy, please contact:</strong>
            <div className="mt-2 text-sm text-charcoal-light/90">admin@pugsleycourtagents.com</div>
          </div>
        </section>

      </div>
    </div>
  )
}
