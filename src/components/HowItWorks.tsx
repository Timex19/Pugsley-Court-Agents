import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
const steps = [
{
  title: 'Submit Your Request',
  desc: 'Send case details, service instructions, and documents through our secure intake process.',
  number: '01'
},
{
  title: 'Assignment & Coordination',
  desc: 'Your request is reviewed and routed to the appropriate local or international service professional.',
  number: '02'
},
{
  title: 'Service Attempts',
  desc: 'Timely, professional attempts are made in full accordance with applicable legal requirements.',
  number: '03'
},
{
  title: 'Status Updates',
  desc: 'Receive ongoing communication keeping you informed at every stage of the process.',
  number: '04'
},
{
  title: 'Proof of Service',
  desc: 'A sworn affidavit or confirmation of service is prepared and delivered for filing.',
  number: '05'
}];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    // ensure ScrollTrigger plugin is registered before creating triggers
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;
    // Animate the connecting line
    gsap.fromTo(
      line,
      {
        height: '0%'
      },
      {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top center',
          end: 'bottom center',
          scrub: true
        }
      }
    );
    // Animate each step fading in
    stepsRef.current.forEach((step, index) => {
      if (!step) return;
      gsap.fromTo(
        step,
        {
          opacity: 0,
          x: index % 2 === 0 ? 50 : -50
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (
        t.vars.trigger === section ||
        stepsRef.current.includes(t.vars.trigger as any))
        {
          t.kill();
        }
      });
    };
  }, []);
  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-24 md:py-32 bg-charcoal text-ivory relative">
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">
            How It Works
          </h2>
          <p className="text-lg text-ivory/70 font-light">
            A streamlined, transparent process designed to give you peace of
            mind from intake to affidavit.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Background Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2"></div>

          {/* Animated Foreground Line */}
          <div
            ref={lineRef}
            className="absolute left-8 md:left-1/2 top-0 w-px bg-gold -translate-x-1/2 origin-top">
          </div>

          <div className="space-y-16">
            {steps.map((step, index) =>
            <div
              key={index}
              ref={(el) => { stepsRef.current[index] = el }}
              className={`relative flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
                {/* Number Node */}
                <div className="absolute left-8 md:left-1/2 w-12 h-12 bg-navy border-2 border-gold rounded-full flex items-center justify-center -translate-x-1/2 z-10 text-gold font-serif font-medium">
                  {step.number}
                </div>

                {/* Content */}
                <div
                className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                
                  <div className="bg-navy/50 p-8 rounded-xl border border-white/5 backdrop-blur-sm hover:border-gold/30 transition-colors duration-300">
                    <h3 className="text-xl font-serif font-medium mb-3 text-white">
                      {step.title}
                    </h3>
                    <p className="text-ivory/70 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}