import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => setIsSubmitting(false), 1500);
  };
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-charcoal text-ivory relative overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-navy/30 skew-x-12 translate-x-20 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <span className="text-sm font-semibold tracking-widest text-gold uppercase mb-4 block">
              Initiate Service
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-white">
              Request Service
            </h2>
            <p className="text-lg text-ivory/70 font-light mb-12 leading-relaxed max-w-md">
              Provide your service details and our team will review your request
              promptly. We handle all inquiries with strict confidentiality.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy border border-white/10 flex items-center justify-center flex-shrink-0 text-gold">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-1">
                    Email Us
                  </h4>
                  <a
                    href="mailto:info@pugsleycourt.com"
                    className="text-lg hover:text-gold transition-colors">
                    
                    info@pugsleycourt.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy border border-white/10 flex items-center justify-center flex-shrink-0 text-gold">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-1">
                    Call Us
                  </h4>
                  <a
                    href="tel:18005550199"
                    className="text-lg hover:text-gold transition-colors">
                    
                    1-800-555-0199
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy border border-white/10 flex items-center justify-center flex-shrink-0 text-gold">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-1">
                    Headquarters
                  </h4>
                  <p className="text-lg text-ivory/90">
                    Serving Nationwide
                    <br />
                    Canada
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-navy p-8 md:p-10 rounded-2xl border border-white/10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-ivory/80">
                    
                    Name / Firm *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-charcoal border border-white/10 rounded-md px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                    placeholder="Jane Doe / ABC Law" />
                  
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-ivory/80">
                    
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-charcoal border border-white/10 rounded-md px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                    placeholder="jane@example.com" />
                  
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-ivory/80">
                    
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full bg-charcoal border border-white/10 rounded-md px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                    placeholder="(555) 123-4567" />
                  
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="service"
                    className="text-sm font-medium text-ivory/80">
                    
                    Service Type
                  </label>
                  <select
                    id="service"
                    className="w-full bg-charcoal border border-white/10 rounded-md px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors appearance-none">
                    
                    <option>Process Serving</option>
                    <option>Rush Service</option>
                    <option>Court Filing</option>
                    <option>Skip Tracing</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="location"
                  className="text-sm font-medium text-ivory/80">
                  
                  Jurisdiction / Location of Service
                </label>
                <input
                  type="text"
                  id="location"
                  className="w-full bg-charcoal border border-white/10 rounded-md px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  placeholder="e.g., Toronto, ON or New York, NY" />
                
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="details"
                  className="text-sm font-medium text-ivory/80">
                  
                  Service Details
                </label>
                <textarea
                  id="details"
                  rows={4}
                  className="w-full bg-charcoal border border-white/10 rounded-md px-4 py-3 text-ivory focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"
                  placeholder="Please provide any relevant details about the service request...">
                </textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold text-navy font-medium py-4 rounded-md hover:bg-gold/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
                
                {isSubmitting ?
                'Submitting...' :

                <>
                    Submit Request <Send size={18} />
                  </>
                }
              </button>

              <p className="text-xs text-center text-ivory/50 mt-4">
                By submitting this form, you agree to our privacy policy and
                terms of service.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>);

}