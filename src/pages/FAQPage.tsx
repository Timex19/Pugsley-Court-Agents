"use client"
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Minus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const FAQ_ITEMS: Array<{ q: string; a: string } > = [
  {
    q: 'What does a process server do?',
    a: `A process server is responsible for serving legal documents such as statements of claim, originating applications, and notices of application in line with court rules and procedural requirements.

At Pugsley Court Agents, we take responsibility for the entire service of process lifecycle, from initial intake through to a completed affidavit of service. Our role is not just to arrange service, but to ensure it is completed properly, defensibly, and in compliance with the applicable rules of court.`
  },
  {
    q: 'What types of documents can you serve?',
    a: `We serve statements of claim, originating applications, notices, subpoenas, motions, and other court documents. If you have an unusual document type, send the details and we will confirm whether we can assist.`
  },
  {
    q: 'Where do you offer service of process?',
    a: `We operate across Canada and work with trusted partners to coordinate service in the United States, the United Kingdom, Ireland, Australia, and other jurisdictions. We handle urban, suburban, and rural locations, and we plan for travel time and local requirements.`
  },
  {
    q: "How is Pugsley Court Agents different from large national process serving companies?",
    a: `We combine legal oversight with local execution. Our agents are trained in court rules and affidavit preparation; we prioritise accuracy and defensibility over speed alone. We also provide clear updates and work directly with legal teams to reduce ambiguity.`
  },
  {
    q: 'Do you work with local process servers?',
    a: `Yes — when a matter requires local knowledge or partners, we work with experienced local process servers who meet our standards for reliability and affidavit quality.`
  },
  {
    q: 'Do you handle international service of process?',
    a: `We regularly coordinate cross-border service by engaging foreign partners and following the applicable local rules, letters rogatory, or Hague Convention steps when required. Provide the jurisdiction and details and we will advise.`
  },
  {
    q: 'What happens if service is difficult or unsuccessful?',
    a: `If service is difficult we document all attempts, steps taken, and alternative strategies. We provide detailed affidavits of attempts and recommend next steps — whether that is substituted service, alternative addresses, or judicial permission where appropriate.`
  },
  {
    q: 'Do you prepare affidavits of service?',
    a: `Yes — every completed service is accompanied by an affidavit or sworn statement of service prepared to meet local court requirements and ready for filing.`
  },
  {
    q: 'Who typically works with Pugsley Court Agents?',
    a: `We work with law firms, government agencies, corporate legal teams, and self-represented litigants who need reliable, court-compliant service.`
  },
  {
    q: 'How do I start a file?',
    a: `Start by using our Request Service form or contact our office with the documents, a proposed date range, and any jurisdictional details. We will confirm availability, estimated timing, and fees.`
  }
]

export function FAQPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const [openIndex, setOpenIndex] = useState<number>(0)

  return (
    <div className="min-h-screen pt-28 pb-20 bg-ivory">
      <div className="container mx-auto px-6 md:px-12">
        <h1 className="text-3xl md:text-4xl font-serif text-navy mb-2 text-center">Frequently Asked Questions (FAQ)</h1>
        <p className="text-sm text-charcoal-light/90 mb-8 text-center">How we manage service of process for clients</p>

        <section className="max-w-3xl mx-auto divide-y divide-stone border-t border-b border-stone bg-transparent">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx} className="py-6">
                <button
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm md:text-base font-medium text-charcoal">{item.q}</span>
                  <span className="ml-4 text-charcoal">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-4 text-sm text-charcoal-light/90 leading-relaxed"
                    >
                      {item.a.split('\n\n').map((para, pIdx) => (
                        <p key={pIdx} className="mb-3">{para}</p>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </section>

        <div className="mt-10 text-center">
          <Link href="/contact" className="inline-block bg-charcoal text-ivory px-6 py-3 rounded-md">Contact us about a case</Link>
        </div>
      </div>
    </div>
  )
}
