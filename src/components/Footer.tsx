import Link from 'next/link';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#050b14] text-ivory/70 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/">
              <img
                src="/pasted-image.svg"
                alt="Pugsley Court Agents Inc Logo"
                className="h-16 w-auto mb-6 opacity-90" />
              
            </Link>
            <p className="text-sm font-light leading-relaxed mb-6">
              Premium process serving and legal support agency serving law
              firms, businesses, and individuals across Canada and
              internationally.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-serif font-medium mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm font-light">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/locations"
                  className="hover:text-gold transition-colors">
                  Locations
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Regions Served */}
          <div>
            <h4 className="text-white font-serif font-medium mb-6">
              Regions Served
            </h4>
            <ul className="space-y-3 text-sm font-light">
              <li>
                <Link
                  href="/locations?country=canada"
                  className="hover:text-gold transition-colors">
                  Canada
                </Link>
              </li>
              <li>
                <Link
                  href="/locations?country=united-states"
                  className="hover:text-gold transition-colors">
                  United States
                </Link>
              </li>
              <li>
                <Link
                  href="/locations?country=australia"
                  className="hover:text-gold transition-colors">
                  Australia
                </Link>
              </li>
              <li>
                <Link
                  href="/locations?country=europe"
                  className="hover:text-gold transition-colors">
                  Europe
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-serif font-medium mb-6">Contact</h4>
            <ul className="space-y-3 text-sm font-light">
              <li>
                <span className="text-ivory/50">Email:</span>{' '}
                <a
                  href="mailto:admin@pugsleycourtagents.com"
                  className="hover:text-gold transition-colors">
                  
                  admin@pugsleycourtagents.com
                </a>
              </li>
              <li>
                <span className="text-ivory/50">Phone:</span>{' '}
                <a
                  href="tel:+12364647062"
                  className="hover:text-gold transition-colors">
                  
                  +1 (236) 464-7062
                </a>
              </li>
              <li className="pt-4">
                <Link
                  href="/contact"
                  className="inline-block px-5 py-2 border border-gold/50 text-gold rounded hover:bg-gold/10 transition-colors">
                  Request Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light">
          <p>
            &copy; {currentYear} Pugsley Court Agents Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>);

}