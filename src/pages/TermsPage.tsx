import { useEffect } from 'react'

export function TermsPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="min-h-screen pt-28 pb-20 bg-ivory">
  <div className="container mx-auto px-6 md:px-12 text-charcoal">
        <h1 className="text-3xl md:text-4xl font-serif text-navy mb-2 text-center">Terms and Conditions</h1>
        <p className="text-sm text-charcoal-light/90 mb-8 text-center">Effective Date: January 19, 2026</p>

        <section className="max-w-3xl mx-auto text-sm leading-relaxed text-charcoal">
          <div className="mb-6">
            <p className="text-base mb-4">Welcome to Pugsley Court Agents ("PCA", "we", "our", or "us"). By accessing our website or engaging our services, you agree to be bound by the following Terms and Conditions.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">1. Scope of Services</h3>
            <p className="mb-2">Pugsley Court Agents provides legal support and court-related services both within Canada and internationally, including in the United States, the United Kingdom, Ireland, Australia, and other jurisdictions where services may be requested. Services include, but are not limited to:</p>
            <ul className="list-disc pl-6 mb-2">
              <li>Coordination and facilitation of service of legal documents (process serving)</li>
              <li>Intake management, instructions, timelines, and client communications</li>
              <li>Coordination of third-party process servers and legal support providers</li>
              <li>Obtaining, reviewing, and delivering affidavits or certificates of service</li>
              <li>Skip tracing, document retrieval, court filings, and other administrative court services (where offered)</li>
            </ul>
            <p className="mb-0">PCA does not provide legal advice, legal opinions, or legal representation. Some services may be performed directly by PCA. Many services—particularly physical service of documents—are performed by independent third-party contractors.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">2. Client Responsibilities</h3>
            <p className="mb-2">Clients are solely responsible for:</p>
            <ul className="list-disc pl-6 mb-2">
              <li>Providing accurate, complete, and lawful documents</li>
              <li>Supplying valid, current, and serviceable addresses</li>
              <li>Disclosing deadlines, urgency, court rules, and jurisdiction-specific requirements</li>
              <li>Confirming whether alternative or substituted service is permitted</li>
            </ul>
            <p className="mb-0">PCA is not responsible for delays, failed service, or adverse outcomes caused by inaccurate information, inaccessible recipients, evasive behaviour, or court-imposed constraints.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">3. Third-Party Contractors</h3>
            <p className="mb-0">Most physical service and certain ancillary services are performed by independent contractors, not employees or agents of PCA. While PCA exercises reasonable care in selecting and coordinating third-party providers, PCA is not liable for the acts or omissions of independent contractors except to the extent required by applicable law.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">4. Service Standards &amp; Timelines</h3>
            <p className="mb-0">Standard service is typically completed within 3–5 business days, where available. Rush or same-day service may be available in select locations; rural, remote, high-risk, or international service may require additional time or fees. All timelines are estimates only and not guarantees. Court deadlines remain the client’s responsibility.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">5. Fees, Payments &amp; Billing</h3>
            <p className="mb-2">Fees are based on factors including location, urgency, number of attempts, contractor costs, jurisdictional complexity, and special instructions.</p>
            <p className="mb-2"><strong>Upfront Payment (Default):</strong> Payment is typically required in full before service is initiated. Once payment is received, PCA will proceed with coordination and dispatch.</p>
            <p className="mb-2"><strong>Post-Service Invoicing (Approved Clients):</strong> Law firms, corporate clients, and government entities may, at PCA’s discretion, be approved for post-service invoicing. Approval may be revoked at any time. Invoices are due within fifteen (15) days of issuance. Late payment may result in suspension or refusal of future services.</p>
            <p className="mb-0"><strong>Additional Costs:</strong> If unforeseen circumstances arise (including evasion, incorrect addresses, additional attempts, jurisdictional complications, or special instructions) that materially increase costs, PCA reserves the right to issue a supplemental invoice. Any additional charges will be communicated as soon as reasonably practicable.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">6. Taxes (Canada and International Services)</h3>
            <p className="mb-0">Pugsley Court Agents is registered for GST/HST under Canadian law. Canadian GST or HST will be charged on taxable supplies made in Canada in accordance with applicable tax rules. Services performed outside Canada are generally not subject to Canadian GST/HST unless required by law. Foreign taxes, duties, or assessments imposed by the jurisdiction where service is performed may apply and are the responsibility of the client.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">7. Proof of Service</h3>
            <p className="mb-0">Upon completion of service, PCA will provide an affidavit or certificate of service or affidavit of attempted service prepared by the serving party. Turnaround time may vary depending on jurisdiction, court requirements, and third-party availability. PCA does not guarantee court acceptance of any affidavit or certificate of service.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">8. Cancellations &amp; Refunds</h3>
            <p className="mb-0">Cancellations before dispatch may qualify for a partial or full refund, less administrative or coordination costs. Cancellations after dispatch or attempted service are non-refundable for work already completed. All refunds are issued at PCA’s discretion and are subject to third-party costs already incurred.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">9. Limitation of Liability</h3>
            <p className="mb-2">PCA is not liable for:</p>
            <ul className="list-disc pl-6 mb-2">
              <li>Failure or inability to serve a party</li>
              <li>Legal consequences arising from delayed or unsuccessful service</li>
              <li>Court rejections, procedural defects, or jurisdictional issues</li>
              <li>Acts or omissions of third-party contractors outside PCA’s direct control</li>
            </ul>
            <p className="mb-0">PCA’s maximum liability, under any circumstance, is limited to the amount paid by the client for the specific service giving rise to the claim.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">10. No Legal Advice</h3>
            <p className="mb-0">PCA is not a law firm. Nothing provided by PCA constitutes legal advice. Clients are encouraged to consult qualified legal counsel regarding procedural or substantive legal matters.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">11. Foreign Service Limitations</h3>
            <p className="mb-0">Court rules, service requirements, timelines, evidentiary standards, and enforcement mechanisms vary by jurisdiction. PCA does not guarantee that service performed outside Canada will meet the procedural requirements of any specific foreign court unless expressly agreed in writing. Clients are responsible for confirming jurisdiction-specific service requirements.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">12. Jurisdiction &amp; Governing Law</h3>
            <p className="mb-0">These Terms and Conditions are governed by the laws of the Province of British Columbia and the applicable federal laws of Canada, without regard to conflict of law principles.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">13. Changes to Terms</h3>
            <p className="mb-0">PCA reserves the right to modify these Terms and Conditions at any time. Continued use of our services constitutes acceptance of the updated terms.</p>
          </div>

          <div className="mt-8 p-4 bg-white rounded shadow-sm border border-stone">
            <strong>If you have questions regarding these Terms and Conditions, please contact:</strong>
            <div className="mt-2 text-sm text-charcoal-light/90">admin@pugsleycourtagents.com</div>
          </div>
        </section>

      </div>
    </div>
  )
}
