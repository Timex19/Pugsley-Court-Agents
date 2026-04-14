import { useEffect } from 'react';
import { Mail, Phone } from 'lucide-react';

export function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-ivory pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h1 className="text-3xl md:text-4xl font-serif font-medium text-navy mb-2">Contact Us</h1>
          <p className="text-sm md:text-base text-charcoal-light/80">For the fastest and most accurate response, email is our preferred method of contact. This allows us to properly review your request, confirm jurisdictional requirements, and provide clear next steps.</p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-xl border border-stone p-6 md:p-8 shadow-sm flex gap-6 items-start">
            <div className="flex-shrink-0 h-12 w-10 rounded-2xl bg-charcoal flex items-center justify-center text-ivory">
              <Mail size={18} />
            </div>
            <div className="min-w-0">
              <div className="text-sm md:text-base font-medium text-navy truncate">admin@pugsleycourtagents.com</div>
              <div className="text-xs text-charcoal-light/80 font-medium mt-2">Email (Preferred)</div>
              <p className="text-sm text-charcoal-light/80 mt-3">Please include any relevant documents, deadlines, and jurisdictions involved so we can assist you efficiently.</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-stone p-6 md:p-8 shadow-sm flex gap-6 items-start">
            <div className="flex-shrink-0 h-12 w-10 rounded-2xl bg-charcoal flex items-center justify-center text-ivory">
              <Phone size={18} />
            </div>
            <div className="min-w-0">
              <div className="text-sm md:text-base font-medium text-navy">+1 (236) 464-7062</div>
              <div className="text-xs text-charcoal-light/80 font-medium mt-2">Phone</div>
              <p className="text-sm text-charcoal-light/80 mt-3">If we are unable to answer immediately, please leave a voicemail and follow up by email for the quickest response.</p>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto bg-ivory-light p-8 md:p-10 rounded-xl">
          <h2 className="text-2xl font-serif font-medium text-navy mb-2 text-center">Get in Touch</h2>
          <p className="text-center text-charcoal-light/80 mb-6">Enter your contact information below and include the service details in your message.</p>

          <div className="bg-white rounded-lg border border-stone p-6 shadow-sm">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-navy">Your Name / Firm *</label>
                <input className="w-full border border-stone rounded-md px-4 py-2 mt-2" placeholder="Your name or law firm" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-navy">Your Email *</label>
                  <input className="w-full border border-stone rounded-md px-4 py-2 mt-2" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="text-sm font-medium text-navy">Your Phone</label>
                  <input className="w-full border border-stone rounded-md px-4 py-2 mt-2" placeholder="Your phone number" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-navy">Service Details *</label>
                <textarea rows={5} className="w-full border border-stone rounded-md px-4 py-2 mt-2 resize-none" placeholder="Please provide the name of the person to be served, their address, and any important details."></textarea>
              </div>

              <div>
                <label className="text-sm font-medium text-navy block">Upload service documents</label>
                <div className="mt-2">
                  <input type="file" />
                </div>
                <p className="text-xs text-charcoal-light/60 mt-2">Optional. Attach PDF or image files related to your matter.</p>
              </div>

              <button type="submit" className="w-full bg-charcoal text-ivory rounded-md py-3 font-medium">Send Message</button>
            </form>
          </div>
        </div>

        <div className="text-center mt-6 text-sm text-charcoal-light/80">We aim to respond to email inquiries within 24-48 hours on business days. For urgent matters, please call.</div>
      </div>
    </div>
  );
}
