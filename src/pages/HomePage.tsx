import { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { ServiceHighlights } from '../components/ServiceHighlights';
import { CoverageSection } from '../components/CoverageSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { HowItWorks } from '../components/HowItWorks';
import { ServicesGrid } from '../components/ServicesGrid';
import { ClientTypes } from '../components/ClientTypes';
import { FAQSection } from '../components/FAQSection';
import { ContactSection } from '../components/ContactSection';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export function HomePage() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);
  return (
    <>
      <Hero />
      <ServiceHighlights />
      <CoverageSection />
      <WhyChooseUs />
      <HowItWorks />
      <ServicesGrid />
      <ClientTypes />
      <FAQSection />
      <ContactSection />
    </>);

}