// Default React import not required with automatic JSX runtime
import { motion } from 'framer-motion';
import {
  Briefcase,
  Zap,
  Landmark,
  Search,
  UserSearch,
  FileCheck,
  Globe,
  Building2 } from
'lucide-react';
const services = [
{
  icon: Briefcase,
  title: 'Process Serving',
  desc: 'Standard service of legal documents across local and national jurisdictions.'
},
{
  icon: Zap,
  title: 'Rush & Priority Service',
  desc: 'Expedited handling for urgent, time-sensitive document delivery.'
},
{
  icon: Landmark,
  title: 'Court Filing Support',
  desc: 'Filing of legal documents at courthouses and administrative tribunals.'
},
{
  icon: Search,
  title: 'Document Retrieval',
  desc: 'Obtaining copies of court records, corporate filings, and public documents.'
},
{
  icon: UserSearch,
  title: 'Skip Tracing Support',
  desc: 'Locating evasive individuals or entities to effect successful service.'
},
{
  icon: FileCheck,
  title: 'Affidavits of Service',
  desc: 'Preparation and swearing of affidavits immediately following service.'
},
{
  icon: Globe,
  title: 'Cross-Border Service',
  desc: 'Coordination of service in international jurisdictions via trusted partners.'
},
{
  icon: Building2,
  title: 'Law Firm Support',
  desc: 'Comprehensive logistical support tailored for legal professionals.'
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
export function ServicesGrid() {
  return (
    <section className="py-24 md:py-32 bg-ivory text-navy">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">
            Comprehensive Legal Support Services
          </h2>
          <p className="text-lg text-charcoal-light/80 font-light">
            A full suite of document logistics and process serving solutions
            designed to support the operational needs of modern legal practice.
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
          
          {services.map((service, index) =>
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{
              y: -5
            }}
            className="bg-white p-8 rounded-lg border border-stone shadow-sm hover:shadow-lg hover:shadow-navy/5 transition-all duration-300 group">
            
              <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center mb-6 text-navy group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                <service.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-serif font-medium mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-charcoal-light/70 font-light leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}