import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
const faqs = [
{
  q: 'What does a process server do?',
  a: 'A process server delivers (serves) legal documents to a defendant or an individual involved in a court case. The server must serve the documents in accordance with the legislation in the area of service, ensuring the individual is properly notified of the legal action against them.'
},
{
  q: 'What types of legal documents can you serve?',
  a: 'We serve a wide variety of legal documents, including Statements of Claim, Subpoenas, Summonses, Notices of Application, Affidavits, Petitions for Divorce, and Demand Letters, among others.'
},
{
  q: 'Do you offer service throughout Canada?',
  a: 'Yes. We provide comprehensive process serving across all Canadian provinces and territories through our established national network of professional agents.'
},
{
  q: 'Do you handle international service requests?',
  a: 'Yes. We coordinate service in key international jurisdictions by partnering with trusted, vetted local agents who understand the specific legal requirements of their region.'
},
{
  q: 'What happens if service is unsuccessful?',
  a: 'If the individual is evasive or cannot be located at the provided address, we provide a detailed Affidavit of Attempted Service. This document can be used by your legal counsel to apply for an order for substituted service.'
},
{
  q: 'Do you provide affidavits of service?',
  a: 'Yes. Upon successful completion of service, we promptly prepare, swear, and provide an Affidavit of Service (or Proof of Service) that is ready for court filing.'
},
{
  q: 'Who typically uses your services?',
  a: 'Our clients include law firms, in-house corporate legal departments, government agencies, financial institutions, and private individuals requiring professional document service.'
},
{
  q: 'How quickly can I get started?',
  a: 'You can initiate a request immediately by using our secure intake form. Once we receive your documents and instructions, we typically assign the file and begin attempts within 24-48 hours, or sooner for rush requests.'
}];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-32 bg-ivory-light text-navy">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-charcoal-light/80 font-light">
            Clear answers regarding our process, capabilities, and service
            standards.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) =>
          <div
            key={index}
            className="bg-white border border-stone rounded-lg overflow-hidden shadow-sm">
            
              <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset">
              
                <span className="font-serif font-medium text-lg pr-8">
                  {faq.q}
                </span>
                <span className="text-gold flex-shrink-0">
                  {openIndex === index ?
                <Minus size={20} /> :

                <Plus size={20} />
                }
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index &&
              <motion.div
                initial={{
                  height: 0,
                  opacity: 0
                }}
                animate={{
                  height: 'auto',
                  opacity: 1
                }}
                exit={{
                  height: 0,
                  opacity: 0
                }}
                transition={{
                  duration: 0.3,
                  ease: 'easeInOut'
                }}>
                
                    <div className="px-6 pb-6 pt-0 text-charcoal-light/80 font-light leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
              }
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>);

}