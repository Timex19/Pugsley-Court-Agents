// Default React import not required with automatic JSX runtime
import { motion } from 'framer-motion';
import { Scale, Building, Landmark, Users, User } from 'lucide-react';
const clients = [
{
  icon: Scale,
  title: 'Law Firms',
  desc: 'Reliable support for litigation teams requiring precise, timely service of pleadings and subpoenas.'
},
{
  icon: Building,
  title: 'In-House Legal Teams',
  desc: 'Corporate document logistics and compliance-driven service for enterprise legal departments.'
},
{
  icon: Landmark,
  title: 'Government & Institutions',
  desc: 'Secure, documented handling of sensitive materials for public sector entities.'
},
{
  icon: Users,
  title: 'Corporations',
  desc: 'Service of demand letters, notices, and commercial legal documents.'
},
{
  icon: User,
  title: 'Individuals',
  desc: 'Professional assistance with family law, small claims, and personal legal matters.'
}];

export function ClientTypes() {
  return (
    <section className="py-24 md:py-32 bg-navy-light text-ivory border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold tracking-widest text-gold uppercase mb-4 block">
              Who We Serve
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium">
              Trusted by Legal Professionals Nationwide
            </h2>
          </div>
          <p className="text-lg text-ivory/70 font-light max-w-md">
            We adapt our approach to meet the specific compliance and reporting
            requirements of our diverse client base.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {clients.map((client, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}
            className="bg-navy p-6 rounded-xl border border-white/5 hover:border-gold/30 transition-colors duration-300">
            
              <client.icon
              size={32}
              className="text-steel mb-6"
              strokeWidth={1.5} />
            
              <h3 className="text-lg font-serif font-medium mb-3 text-white">
                {client.title}
              </h3>
              <p className="text-sm text-ivory/60 font-light leading-relaxed">
                {client.desc}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}