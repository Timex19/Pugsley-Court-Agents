"use client"
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronRight } from 'lucide-react';
import { getRegionsByCountry, searchRegions } from '../data/locationsData';
import { TestimonialCard } from '../components/TestimonialCard';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
type Country = 'Canada' | 'United States' | 'Australia' | 'Europe';
const countrySlugMap: Record<string, Country> = {
  'canada': 'Canada',
  'united-states': 'United States',
  'australia': 'Australia',
  'europe': 'Europe'
};
const countryData: Record<
  Country,
  {
    title: string;
    description: string;
  }> =
{
  Canada: {
    title: 'Process Serving Throughout Canada',
    description:
    'Full-service process serving across every province and territory, including rural and remote areas. Select your region below to view coverage details.'
  },
  'United States': {
    title: 'Process Serving Throughout the United States',
    description:
    'Reliable process serving across all U.S. states, from major cities to smaller jurisdictions. Select your state below to get started.'
  },
  Australia: {
    title: 'Process Serving Throughout Australia',
    description:
    'Process serving available across all Australian states and territories, including remote regions. Select your state below for detailed coverage.'
  },
  Europe: {
    title: 'Process Serving Throughout Europe',
    description:
    'Cross-border process serving across European countries. We coordinate service across jurisdictions with compliant documentation. Select your country below.'
  }
};
export function LocationsPage() {
  const searchParams = useSearchParams();
  const countryParam = searchParams ? searchParams.get('country') : null;
  const initialCountry = countryParam && countrySlugMap[countryParam] ? countrySlugMap[countryParam] : 'Canada';
  const [activeCountry, setActiveCountry] = useState<Country>(initialCountry);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (countryParam && countrySlugMap[countryParam]) {
      setActiveCountry(countrySlugMap[countryParam]);
    }
  }, [countryParam]);
  const allRegions = useMemo(() => {
    if (searchQuery.trim()) {
      return searchRegions(searchQuery, activeCountry);
    }
    return getRegionsByCountry(activeCountry);
  }, [activeCountry, searchQuery]);
  const regions = showAll ? allRegions : allRegions.slice(0, 12);
  return (
    <div className="min-h-screen bg-ivory pt-24 pb-16">
      <div className="container mx-auto px-6 md:px-12">

        {/* Top Hero with stats */}
        <div className="bg-gradient-to-r from-ivory to-white rounded-2xl p-8 mb-10 border border-stone shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-serif font-medium mb-2 text-navy">Find trusted process servers in your area</h1>
              <p className="text-charcoal-light/80">Fast, compliant, and documented service across multiple jurisdictions — browse coverage by country or search for your region.</p>
            </div>
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-3xl font-serif font-medium text-gold">{getRegionsByCountry(activeCountry).length}</div>
                <div className="text-sm text-charcoal-light/80">Regions covered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-serif font-medium text-navy">24/7</div>
                <div className="text-sm text-charcoal-light/80">Rush support</div>
              </div>
            </div>
          </div>
        </div>
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4 text-navy">
            Service Areas
          </h1>
          <p className="text-lg text-charcoal-light/80 font-light">
            Complete coverage across local, national, and international
            jurisdictions. Browse your area below.
          </p>
        </div>

        {/* Country Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-stone/30 rounded-full p-1.5 gap-1">
            {(
            ['Canada', 'United States', 'Australia', 'Europe'] as Country[]).
            map((country) =>
            <button
              key={country}
              onClick={() => {
                setActiveCountry(country);
                setSearchQuery('');
              }}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCountry === country ? 'bg-white text-navy shadow-sm' : 'text-charcoal-light/70 hover:text-navy'}`}>
              
                {country}
              </button>
            )}
          </div>
        </div>

        {/* Country-specific content */}
        <motion.div
          key={activeCountry}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.4
          }}
          className="max-w-5xl mx-auto">
          
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4 text-navy">
              {countryData[activeCountry].title}
            </h2>
            <p className="text-lg text-charcoal-light/80 font-light max-w-3xl mx-auto">
              {countryData[activeCountry].description}
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-light/40"
                size={20} />
              
              <input
                type="text"
                placeholder="Search by region..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-white border border-stone rounded-full text-navy placeholder:text-charcoal-light/40 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all" />
              
            </div>
          </div>

          {/* Regions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {regions.map((region) => {
            const href = region?.slug ? `/locations/${region.slug}` : '/locations';
            return (
              <Link
                key={region.id}
                href={href}
                className="bg-white p-6 rounded-lg border border-stone hover:border-gold/50 transition-all duration-300 group">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-serif font-medium text-navy group-hover:text-gold transition-colors">
                    {region.name}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-charcoal-light/60 group-hover:text-gold transition-colors">
                    <span>View details</span>
                    <ChevronRight size={16} />
                  </div>
                </div>
              </Link>
            )
            })}
          </div>

          {regions.length === 0 &&
          <div className="text-center py-12">
              <p className="text-charcoal-light/60">
                No regions found matching "{searchQuery}"
              </p>
            </div>
          }

          {/* Testimonials strip */}
          <div className="mt-12 mb-12">
            <h3 className="text-2xl font-serif font-medium text-navy mb-4">What clients say</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <TestimonialCard quote="On-time, documented service with excellent communication." author="A. Reynolds" role="Litigation Assistant" />
              <TestimonialCard quote="They handled a complex cross-jurisdictional matter with ease." author="K. Morgan" role="Senior Counsel" />
              <TestimonialCard quote="Professional, fast, and court-ready affidavits." author="L. Chen" role="Paralegal" />
            </div>
          </div>

          {/* Show All Regions Button */}
          {!searchQuery && allRegions.length > 12 &&
          <div className="text-center">
              <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3 bg-charcoal text-ivory rounded-full hover:bg-charcoal-light transition-colors font-medium">
              
                {showAll ? 'Show fewer' : 'Show all regions'}
              </button>
            </div>
          }
        </motion.div>
      </div>
    </div>);

}