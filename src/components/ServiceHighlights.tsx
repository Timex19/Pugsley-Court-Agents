// Default React import not required with automatic JSX runtime
import { motion } from 'framer-motion';
import { RepeatIcon, FileTextIcon, BellIcon, NetworkIcon } from 'lucide-react';
const highlights = [
{
  title: 'Multiple Attempts',
  description:
  'Persistent, professional service efforts to ensure successful delivery on every assignment.',
  icon: RepeatIcon
},
{
  title: 'Affidavit of Service',
  description:
  'Properly documented, signed, sworn, and court-ready for immediate filing.',
  icon: FileTextIcon
},
{
  title: 'Real-Time Updates',
  description:
  'Clear, consistent communication from assignment through to completion.',
  icon: BellIcon
},
{
  title: 'Professional Coordination',
  description:
  'Centralized handling for local, national, and cross-border service requests.',
  icon: NetworkIcon
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};
export function ServiceHighlights() {
  return (
    <section id="services" className="py-24 md:py-32 bg-ivory text-navy">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-widest text-steel uppercase mb-4 block">
            The Pugsley Standard
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">
            Trusted Service, Every Step
          </h2>
          <p className="text-lg text-charcoal-light/80 font-light">
            We operate with precision and discretion, ensuring your legal
            documents are handled with the utmost professionalism from intake to
            final affidavit.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px'
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {highlights.map((item, index) =>
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{
              y: -8,
              transition: {
                duration: 0.3
              }
            }}
            className="bg-white p-8 rounded-lg border border-stone shadow-sm hover:shadow-xl hover:shadow-navy/5 transition-shadow duration-300">
            
              <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center mb-6 text-gold">
                <item.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-medium mb-3">
                {item.title}
              </h3>
              <p className="text-charcoal-light/70 font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}