"use client"
import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { getRegionBySlug } from '../data/locationsData';
import { ArrowLeft } from 'lucide-react';
import CoverageMap from '../components/CoverageMap';
import { TestimonialCard } from '../components/TestimonialCard';
// FAQSection not used on this page
export function LocationDetailPage() {
  const router = useRouter();
  const { slug } = router.query as { slug?: string };
  const region = slug ? getRegionBySlug(Array.isArray(slug) ? slug[0] : slug) : undefined;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  if (!region) {
    return (
      <div className="min-h-screen bg-ivory pt-32 pb-16 flex flex-col items-center justify-center">
        <h1 className="text-3xl font-serif text-navy mb-4">
          Location Not Found
        </h1>
        <button
          onClick={() => router.push('/locations')}
          className="text-gold hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Locations
        </button>
      </div>);

  }
  return (
    <div className="min-h-screen bg-ivory pt-24">
      {/* Hero Section */}
      <div className="bg-ivory py-16 md:py-24 border-b border-stone">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 text-sm text-charcoal-light/60 hover:text-gold mb-6 transition-colors">
                <ArrowLeft size={16} /> Back to all locations
              </Link>
              <h1 className="text-5xl md:text-6xl font-serif font-medium text-navy mb-4">
                Process Servers in <br />
                <span className="text-charcoal-light/80">{region.name}</span>
              </h1>
              <div className="flex gap-4 mt-8">
                <a
                  href="#contact-form"
                  className="px-6 py-3 bg-charcoal text-ivory rounded font-medium hover:bg-charcoal-light transition-colors">
                  
                  Request Service
                </a>
                <a
                  href="tel:+12364647062"
                  className="px-6 py-3 bg-white text-navy border border-stone rounded font-medium hover:border-gold transition-colors">
                  
                  Call Now
                </a>
              </div>
            </div>
            <div>
              <p className="text-lg text-charcoal-light/80 font-light leading-relaxed">
                {region.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats + coverage map */}
      <div className="py-12 bg-ivory">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="col-span-2">
              <div className="flex gap-6 mb-6">
                <div className="bg-white border border-stone rounded-lg p-6 text-center">
                  <div className="text-3xl font-serif font-medium text-gold">{region.cities.length}</div>
                  <div className="text-sm text-charcoal-light/80">Major cities covered</div>
                </div>
                <div className="bg-white border border-stone rounded-lg p-6 text-center">
                  <div className="text-3xl font-serif font-medium text-navy">24–48h</div>
                  <div className="text-sm text-charcoal-light/80">Typical start time</div>
                </div>
                <div className="bg-white border border-stone rounded-lg p-6 text-center">
                  <div className="text-3xl font-serif font-medium text-navy">✓</div>
                  <div className="text-sm text-charcoal-light/80">Affidavit ready</div>
                </div>
              </div>

              <h3 className="text-2xl font-serif font-medium text-navy mb-4">How we handle service in {region.name}</h3>
              <ol className="list-decimal list-inside space-y-3 text-charcoal-light/80 font-light mb-8">
                <li>Intake & document review to confirm service method and jurisdictional rules.</li>
                <li>Local assignment to a regional specialist with court experience.</li>
                <li>Attempts documented; affidavit prepared and delivered immediately after service.</li>
              </ol>

              <div className="mb-8">
                <h4 className="text-lg font-medium text-navy mb-3">What clients say</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <TestimonialCard quote="Fast and professional — affidavit was court-ready." author="M. Douglas" role="Litigation Paralegal" />
                  <TestimonialCard quote="Reliable service even in remote areas." author="S. Patel" role="Managing Counsel" />
                </div>
              </div>
            </div>

            <div>
              <CoverageMap cities={region.cities} center={region.center} />
              <div className="mt-6">
                <a href="#contact-form" className="w-full inline-block text-center px-4 py-3 bg-gold text-navy rounded font-medium">Request service in {region.name}</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="py-20 bg-stone/20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto bg-white p-10 md:p-12 rounded-xl border border-stone shadow-sm">
            <h2 className="text-2xl md:text-3xl font-serif font-medium text-navy mb-6">
              Why Choose Our Services in {region.name}
            </h2>
            <p className="text-charcoal-light/80 font-light leading-relaxed mb-6">
              {region.whyChoose}
            </p>
            <ul className="space-y-3">
              {region.serviceHighlights.map((highlight, index) =>
              <li
                key={index}
                className="flex items-start gap-3 text-charcoal-light/80 font-light">
                
                  <span className="text-gold mt-1">•</span>
                  {highlight}
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div id="contact-form" className="py-20 bg-ivory">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-navy mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-charcoal-light/80 font-light">
              Enter your contact information below and include the service
              details in your message.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-white p-8 md:p-10 rounded-xl border border-stone shadow-sm">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-navy">
                  Your Name / Firm *
                </label>
                <input
                  type="text"
                  className="w-full border border-stone rounded-md px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  placeholder="Your name or law firm" />
                
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-navy">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    className="w-full border border-stone rounded-md px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                    placeholder="you@example.com" />
                  
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-navy">
                    Your Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full border border-stone rounded-md px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                    placeholder="Your phone number" />
                  
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-navy">
                  Service Details *
                </label>
                <textarea
                  rows={5}
                  className="w-full border border-stone rounded-md px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"
                  placeholder="Please provide the name of the person to be served, their address, and any important details.">
                </textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-navy block">
                  Upload service documents
                </label>
                <button
                  type="button"
                  className="px-4 py-2 bg-charcoal text-ivory rounded text-sm hover:bg-charcoal-light transition-colors">
                  
                  Choose Files
                </button>
                <p className="text-xs text-charcoal-light/60 mt-1">
                  Optional. Attach PDF or image files related to your matter.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-charcoal text-ivory font-medium py-4 rounded-md hover:bg-charcoal-light transition-colors">
                
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>);

}