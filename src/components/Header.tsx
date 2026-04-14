"use client"
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname() || '/' 
  const isHomePage = pathname === '/' 

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const showDarkHeader = isScrolled || !isHomePage

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${showDarkHeader ? 'bg-navy/90 backdrop-blur-md py-4 shadow-lg shadow-black/10' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 z-50">
          <img src="/pasted-image.svg" alt="Pugsley Court Agents Inc Logo" className="h-14 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/locations" className="text-sm font-medium text-ivory/80 hover:text-gold transition-colors">Locations</Link>
          <a href={isHomePage ? '#services' : '/#services'} className="text-sm font-medium text-ivory/80 hover:text-gold transition-colors">Services</a>
          <Link href="/contact" className="text-sm font-medium text-ivory/80 hover:text-gold transition-colors">Contact Us</Link>
          <Link href="/about" className="text-sm font-medium text-ivory/80 hover:text-gold transition-colors">About</Link>

          {/* More dropdown (hover and focus) */}
          <div className="relative group">
            <button className="text-sm font-medium text-ivory/80 hover:text-gold transition-colors flex items-center gap-1" aria-haspopup="true" aria-expanded="false">
              More
              <ChevronDown size={12} />
            </button>
            <div className="absolute right-0 mt-2 w-52 bg-navy/95 border border-charcoal-light rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150">
              <ul className="flex flex-col py-2">
                <li>
                  <Link href="/faq" className="block px-4 py-2 text-sm text-ivory/90 hover:bg-ivory/5">FAQ</Link>
                </li>
                <li>
                  <Link href="/terms" className="block px-4 py-2 text-sm text-ivory/90 hover:bg-ivory/5">Terms &amp; Conditions</Link>
                </li>
                <li>
                  <Link href="/privacy" className="block px-4 py-2 text-sm text-ivory/90 hover:bg-ivory/5">Privacy Policy</Link>
                </li>
              </ul>
            </div>
          </div>

          <Link href="/contact" className="px-6 py-2.5 bg-gold text-navy font-medium text-sm rounded hover:bg-gold/90 transition-colors">Request Service</Link>
        </nav>

        <button className="lg:hidden text-ivory z-50 p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute top-full left-0 right-0 bg-navy border-t border-charcoal-light shadow-xl lg:hidden">
              <nav className="flex flex-col p-6 gap-4">
                <Link href="/locations" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-ivory/90 hover:text-gold py-2 border-b border-charcoal-light/50">Locations</Link>
                <a href={isHomePage ? '#services' : '/#services'} onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-ivory/90 hover:text-gold py-2 border-b border-charcoal-light/50">Services</a>
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-ivory/90 hover:text-gold py-2 border-b border-charcoal-light/50">Contact Us</Link>
                <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-ivory/90 hover:text-gold py-2 border-b border-charcoal-light/50">About</Link>
                <Link href="/faq" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-ivory/90 hover:text-gold py-2 border-b border-charcoal-light/50">FAQ</Link>
                <Link href="/terms" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-ivory/90 hover:text-gold py-2 border-b border-charcoal-light/50">Terms &amp; Conditions</Link>
                <Link href="/privacy" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-ivory/90 hover:text-gold py-2 border-b border-charcoal-light/50">Privacy Policy</Link>
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="mt-4 px-6 py-3 bg-gold text-navy font-medium text-center rounded hover:bg-gold/90 transition-colors">Request Service</Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
