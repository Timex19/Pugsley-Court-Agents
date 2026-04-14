import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Globe, ShieldCheck } from 'lucide-react';
export function CoverageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const stats = statsRef.current;
    if (!section || !content || !stats) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });
    tl.fromTo(
      content.children,
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      }
    ).fromTo(
      stats.children,
      {
        scale: 0.9,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.2)'
      },
      '-=0.4'
    );
    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === section) t.kill();
      });
    };
  }, []);
  return (
    <section
      id="coverage"
      ref={sectionRef}
      className="py-24 md:py-32 bg-navy relative overflow-hidden">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-gold"
          preserveAspectRatio="none">
          
          <path d="M0,100 C20,80 50,20 100,0 L100,100 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div ref={contentRef} className="max-w-2xl">
            <span className="text-sm font-semibold tracking-widest text-gold uppercase mb-4 block">
              Operational Reach
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-ivory">
              Process Serving Across Canada and Beyond
            </h2>
            <p className="text-lg text-ivory/70 font-light mb-6 leading-relaxed">
              We provide comprehensive legal document service across all
              Canadian provinces and territories, ensuring your documents reach
              their destination regardless of jurisdiction.
            </p>
            <p className="text-lg text-ivory/70 font-light mb-10 leading-relaxed">
              For cross-border requirements, our established network of trusted
              international partners allows us to coordinate service in key
              global jurisdictions with the same level of professionalism and
              compliance.
            </p>

            <ul className="space-y-4 mb-10">
              {[
              'All Canadian Provinces & Territories',
              'Major Cities & Regional Jurisdictions',
              'Trusted International Partner Network'].
              map((item, i) =>
              <li key={i} className="flex items-center gap-3 text-ivory/90">
                  <ShieldCheck size={20} className="text-gold" />
                  <span>{item}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Stats/Visual Side */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-navy rounded-2xl border border-charcoal-light shadow-2xl transform rotate-3 scale-105"></div>
            <div
              ref={statsRef}
              className="relative bg-charcoal rounded-2xl border border-charcoal-light p-8 md:p-12 grid grid-cols-1 sm:grid-cols-2 gap-8 shadow-xl">
              
              <div className="flex flex-col items-center text-center p-6 bg-navy/50 rounded-xl border border-white/5">
                <MapPin
                  size={40}
                  className="text-gold mb-4"
                  strokeWidth={1.5} />
                
                <span className="text-4xl font-serif font-medium text-ivory mb-2">
                  10+
                </span>
                <span className="text-sm text-ivory/60 uppercase tracking-wider">
                  Provinces & Territories
                </span>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-navy/50 rounded-xl border border-white/5">
                <Globe
                  size={40}
                  className="text-steel mb-4"
                  strokeWidth={1.5} />
                
                <span className="text-4xl font-serif font-medium text-ivory mb-2">
                  15+
                </span>
                <span className="text-sm text-ivory/60 uppercase tracking-wider">
                  Intl. Jurisdictions
                </span>
              </div>

              <div className="sm:col-span-2 flex flex-col items-center text-center p-6 bg-navy/50 rounded-xl border border-white/5">
                <span className="text-5xl font-serif font-medium text-ivory mb-2">
                  100+
                </span>
                <span className="text-sm text-ivory/60 uppercase tracking-wider">
                  Cities Covered Nationwide
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}