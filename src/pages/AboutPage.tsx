"use client"
import { useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-ivory pt-28 pb-20">
      {/* Hero */}
      <section className="bg-ivory">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.h1 className="text-4xl md:text-5xl font-serif font-medium text-navy mb-4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            From a Small Alberta Town to Serving The World
          </motion.h1>
          <motion.p className="text-base text-charcoal-light/80 max-w-3xl mx-auto mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            Pugsley Court Agents began with one file, one phone, and one law student working out of a basement in Okotoks, Alberta.
          </motion.p>
          <div className="flex justify-center gap-4">
            <Link href="/contact" className="inline-block bg-gold text-navy px-6 py-3 rounded-md font-medium shadow">Contact Us</Link>
            <a href="#our-system" className="inline-block border border-stone text-navy px-6 py-3 rounded-md font-medium">How we work</a>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 md:px-12 mt-10">
        {/* Stats band */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl border border-stone p-6 text-center shadow-sm">
            <div className="text-3xl font-semibold text-navy">15+</div>
            <div className="text-sm text-charcoal-light/90">Years serving legal professionals</div>
          </div>
          <div className="bg-white rounded-xl border border-stone p-6 text-center shadow-sm">
            <div className="text-3xl font-semibold text-navy">4</div>
            <div className="text-sm text-charcoal-light/90">Countries actively served</div>
          </div>
          <div className="bg-white rounded-xl border border-stone p-6 text-center shadow-sm">
            <div className="text-3xl font-semibold text-navy">25k+</div>
            <div className="text-sm text-charcoal-light/90">Files managed</div>
          </div>
        </section>

        <main className="max-w-4xl mx-auto space-y-8">
          <section id="our-system" className="bg-white rounded-xl border border-stone p-6 md:p-8 shadow-sm">
            <p className="text-sm text-charcoal-light/90 leading-relaxed">What started as a simple solution for local lawyers quickly grew into a full-scale, Canada-wide process serving operation — and has since expanded internationally. Today, we operate across Canada, the United States, Australia, the United Kingdom, and Ireland, delivering reliable, court-compliant service in every region we serve, from major urban centres to rural, remote, and hard-to-reach communities.</p>
          </section>

          <section className="bg-white rounded-xl border border-stone p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-navy mb-3">We built a system to do it right</h2>
            <p className="text-sm text-charcoal-light/90 leading-relaxed">From the beginning, we saw what was missing: dependable, efficient, and procedurally precise document delivery that lawyers, governments, and self-represented individuals could trust — without confusion, delays, or shortcuts. So, we built a system designed to do it right.</p>
          </section>

          <section className="bg-white rounded-xl border border-stone p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-medium text-navy mb-3">Our Principles</h3>
            <ul className="list-inside space-y-2 text-sm text-charcoal-light/90">
              <li><strong>Be clear.</strong> We communicate plainly about requirements and timelines.</li>
              <li><strong>Be efficient.</strong> We coordinate quickly to reduce delays and extra steps.</li>
              <li><strong>Always do it right — the first time.</strong> Accuracy matters: court rules and affidavits demand precision.</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl border border-stone p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-medium text-navy mb-3">Professional, legally-trained agents</h3>
            <p className="text-sm text-charcoal-light/90 leading-relaxed">Our operations are led by legally trained agents who understand court rules, procedural requirements, and the real-world consequences of improper service. Every file matters, and every instruction is treated with care and attention to detail.</p>
          </section>

          <section className="bg-white rounded-xl border border-stone p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-medium text-navy mb-3">Cross-jurisdictional expertise</h3>
            <p className="text-sm text-charcoal-light/90 leading-relaxed">Whether you are serving documents in a rural town, a major city centre, or across borders, we are equipped to manage the service seamlessly. Our team regularly coordinates service across multiple provinces, states, and international jurisdictions, ensuring that local rules are respected, timelines are met, and affidavits are completed correctly.</p>
          </section>

          <section className="bg-ivory-light rounded-xl p-6 md:p-8 text-center">
            <blockquote className="mx-auto max-w-2xl text-sm text-charcoal-light/90 italic leading-relaxed">We look forward to working with you.</blockquote>
            <div className="mt-4 font-medium text-navy">Sincerely,</div>
            <div className="mt-1 text-sm text-charcoal-light/90">Thomas Pugsley<br/>Chief Executive Officer<br/>Pugsley Court Agents Inc.</div>
          </section>

          <div className="text-center">
            <Link href="/contact" className="inline-block bg-charcoal text-ivory px-6 py-3 rounded-md font-medium">Contact Us</Link>
          </div>
        </main>

        {/* Highlights */}
        <section className="mt-12">
          <h3 className="text-xl font-semibold text-navy mb-6 text-center">Why firms choose us</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-stone p-6 text-center shadow-sm">
              <div className="text-2xl font-semibold text-navy mb-2">Court-ready affidavits</div>
              <p className="text-sm text-charcoal-light/90">Affidavits prepared and formatted to meet local requirements every time.</p>
            </div>
            <div className="bg-white rounded-xl border border-stone p-6 text-center shadow-sm">
              <div className="text-2xl font-semibold text-navy mb-2">Nationwide reach</div>
              <p className="text-sm text-charcoal-light/90">We coordinate service across provinces, states, and international jurisdictions.</p>
            </div>
            <div className="bg-white rounded-xl border border-stone p-6 text-center shadow-sm">
              <div className="text-2xl font-semibold text-navy mb-2">Fast, transparent service</div>
              <p className="text-sm text-charcoal-light/90">Real-time updates and clear timelines so you can plan with confidence.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}