// Default React import not required with automatic JSX runtime
import { motion } from 'framer-motion';
import {
  Shield,
  DollarSign,
  Headset,
  Map,
  MapPin,
  FileSignature,
  Network,
  Globe2 } from
'lucide-react';
const reasons = [
{
  icon: Map,
  title: 'Complete Coverage',
  desc: 'Nationwide service across all Canadian provinces and territories.'
},
{
  icon: DollarSign,
  title: 'Flat Rates',
  desc: 'Transparent, predictable pricing with no hidden fees.'
},
{
  icon: Headset,
  title: 'Dedicated Support',
  desc: 'Responsive team available to answer questions and provide updates.'
},
{
  icon: MapPin,
  title: 'Local Expertise',
  desc: 'Deep understanding of regional court rules and service requirements.'
},
{
  icon: Shield,
  title: 'Trusted & Reliable',
  desc: 'A proven track record of successful service for top law firms.'
},
{
  icon: FileSignature,
  title: 'Court-Ready Documentation',
  desc: 'Accurate, sworn affidavits prepared promptly after service.'
},
{
  icon: Network,
  title: 'Coordinated Network',
  desc: 'Centralized management of multiple service requests.'
},
{
  icon: Globe2,
  title: 'International Reach',
  desc: 'Established partnerships for cross-border document service.'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};
export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-ivory-light text-navy">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">
            Why Leading Firms Trust Pugsley Court Agents
          </h2>
          <p className="text-lg text-charcoal-light/80 font-light">
            We combine national reach with local expertise to deliver a premium,
            reliable legal support experience.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-50px'
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {reasons.map((reason, index) =>
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-white p-6 rounded-lg border border-stone hover:border-gold/50 transition-colors duration-300 group">
            
              <div className="mb-4 text-steel group-hover:text-gold transition-colors duration-300">
                <reason.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-serif font-medium mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-charcoal-light/70 font-light leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}