export interface Region {
  id: string;
  name: string;
  country: string;
  slug: string;
  description: string;
  cities: string[];
  whyChoose: string;
  serviceHighlights: string[];
  // optional geographic center for map previews
  center?: { lat: number; lng: number };
}

export const locationsData: Region[] = [
// Canada
{
  id: 'alberta',
  name: 'Alberta',
  country: 'Canada',
  slug: 'alberta',
  center: { lat: 53.9333, lng: -116.5765 },
  description:
  "Pugsley Court Agents provides process serving across Alberta for lawyers, legal professionals, government agencies, and self-represented individuals. Whether you're filing a civil claim in Calgary, serving family law documents in Edmonton, or coordinating court orders in Red Deer or Lethbridge, our experienced process servers handle service quickly, correctly, and in line with Alberta's Rules of Court and local practice requirements.",
  cities: [
  'Calgary',
  'Edmonton',
  'Red Deer',
  'Lethbridge',
  'Grande Prairie',
  'Medicine Hat'],

  whyChoose:
  'We provide process serving throughout Alberta, including Calgary, Edmonton, Red Deer, Lethbridge, Grande Prairie, and Medicine Hat. Our experienced team understands local court procedures, filing requirements, and jurisdiction-specific regulations to ensure accurate, compliant service every time.',
  serviceHighlights: [
  'Every attempt is carefully documented with proof of service',
  'Clients receive timely updates from start to finish',
  'Regional specialists ensure legal documents are handled with precision and professionalism']

},
{
  id: 'british-columbia',
  name: 'British Columbia',
  country: 'Canada',
  slug: 'british-columbia',
  description:
  'Professional process serving throughout British Columbia, including Vancouver, Victoria, Surrey, and all major municipalities. Our BC agents understand provincial court rules and ensure compliant service across the province.',
  cities: [
  'Vancouver',
  'Victoria',
  'Surrey',
  'Burnaby',
  'Richmond',
  'Kelowna'],

  whyChoose:
  'Our British Columbia team provides reliable service across the Lower Mainland, Vancouver Island, and interior regions with deep knowledge of BC Supreme Court and Provincial Court requirements.',
  serviceHighlights: [
  'Coverage across all BC regions and municipalities',
  'Expert knowledge of BC court procedures',
  'Fast turnaround for rush and standard service']

},
{
  id: 'manitoba',
  name: 'Manitoba',
  country: 'Canada',
  slug: 'manitoba',
  description:
  'Comprehensive process serving across Manitoba, with primary coverage in Winnipeg and extending to Brandon, Steinbach, and rural communities throughout the province.',
  cities: [
  'Winnipeg',
  'Brandon',
  'Steinbach',
  'Thompson',
  'Portage la Prairie'],

  whyChoose:
  "Manitoba-based agents with extensive experience serving documents in accordance with Manitoba Court of Queen's Bench rules and local practice directives.",
  serviceHighlights: [
  'Winnipeg and rural Manitoba coverage',
  'Understanding of Manitoba court requirements',
  'Bilingual service available']

},
{
  id: 'new-brunswick',
  name: 'New Brunswick',
  country: 'Canada',
  slug: 'new-brunswick',
  description:
  'Process serving throughout New Brunswick, covering Moncton, Saint John, Fredericton, and surrounding areas with bilingual service capabilities.',
  cities: ['Moncton', 'Saint John', 'Fredericton', 'Dieppe', 'Bathurst'],
  whyChoose:
  'Bilingual agents serving all regions of New Brunswick with knowledge of both English and French court documentation requirements.',
  serviceHighlights: [
  'Bilingual English/French service',
  'Coverage across all NB regions',
  'Knowledge of provincial court rules']

},
{
  id: 'newfoundland-labrador',
  name: 'Newfoundland and Labrador',
  country: 'Canada',
  slug: 'newfoundland-labrador',
  description:
  "Reliable process serving across Newfoundland and Labrador, including St. John's, Corner Brook, and remote communities throughout the province.",
  cities: [
  "St. John's",
  'Corner Brook',
  'Mount Pearl',
  'Paradise',
  'Conception Bay South'],

  whyChoose:
  'Experienced agents serving Newfoundland and Labrador with understanding of unique geographic challenges and provincial court procedures.',
  serviceHighlights: [
  'Service to remote and rural areas',
  'Knowledge of NL court requirements',
  'Reliable coverage across the province']

},
{
  id: 'nova-scotia',
  name: 'Nova Scotia',
  country: 'Canada',
  slug: 'nova-scotia',
  description:
  'Professional process serving throughout Nova Scotia, with comprehensive coverage in Halifax, Dartmouth, Sydney, and all regional municipalities.',
  cities: ['Halifax', 'Dartmouth', 'Sydney', 'Truro', 'New Glasgow'],
  whyChoose:
  'Nova Scotia specialists with deep knowledge of Supreme Court and Small Claims Court procedures across all regions of the province.',
  serviceHighlights: [
  'Halifax Regional Municipality expertise',
  'Cape Breton and rural coverage',
  'Understanding of NS court rules']

},
{
  id: 'ontario',
  name: 'Ontario',
  country: 'Canada',
  slug: 'ontario',
  description:
  'Extensive process serving network across Ontario, covering Toronto, Ottawa, Mississauga, Hamilton, London, and all major cities with experienced local agents.',
  cities: [
  'Toronto',
  'Ottawa',
  'Mississauga',
  'Hamilton',
  'London',
  'Kitchener',
  'Windsor'],

  whyChoose:
  "Ontario's largest process serving network with agents in every major city and deep expertise in Superior Court, Small Claims Court, and Family Court procedures.",
  serviceHighlights: [
  'Province-wide coverage including GTA',
  'Expert knowledge of Ontario court rules',
  'Same-day rush service available in major cities']

},
{
  id: 'prince-edward-island',
  name: 'Prince Edward Island',
  country: 'Canada',
  slug: 'prince-edward-island',
  description:
  'Complete process serving coverage across Prince Edward Island, including Charlottetown, Summerside, and all communities throughout the province.',
  cities: ['Charlottetown', 'Summerside', 'Stratford', 'Cornwall'],
  whyChoose:
  "PEI-based agents with comprehensive knowledge of the island's court system and local service requirements.",
  serviceHighlights: [
  'Island-wide coverage',
  'Knowledge of PEI court procedures',
  'Personal service with local expertise']

},
{
  id: 'quebec',
  name: 'Quebec',
  country: 'Canada',
  slug: 'quebec',
  description:
  'Bilingual process serving throughout Quebec, covering Montreal, Quebec City, Laval, Gatineau, and all regions with French and English service capabilities.',
  cities: [
  'Montreal',
  'Quebec City',
  'Laval',
  'Gatineau',
  'Longueuil',
  'Sherbrooke'],

  whyChoose:
  "Fully bilingual agents with expertise in Quebec's unique civil law system and Code of Civil Procedure requirements.",
  serviceHighlights: [
  'Bilingual French/English service',
  'Expertise in Quebec civil law',
  'Coverage across all regions']

},
{
  id: 'saskatchewan',
  name: 'Saskatchewan',
  country: 'Canada',
  slug: 'saskatchewan',
  description:
  'Professional process serving across Saskatchewan, including Regina, Saskatoon, and rural communities throughout the province.',
  cities: [
  'Regina',
  'Saskatoon',
  'Prince Albert',
  'Moose Jaw',
  'Swift Current'],

  whyChoose:
  "Saskatchewan agents with knowledge of Queen's Bench and Provincial Court rules serving all regions of the province.",
  serviceHighlights: [
  'Urban and rural coverage',
  'Understanding of SK court procedures',
  'Reliable service across the province']

},
{
  id: 'northwest-territories',
  name: 'Northwest Territories',
  country: 'Canada',
  slug: 'northwest-territories',
  description:
  'Process serving across the Northwest Territories, including Yellowknife and remote communities, with understanding of territorial court procedures.',
  cities: ['Yellowknife', 'Hay River', 'Inuvik', 'Fort Smith'],
  whyChoose:
  'Specialized service for NWT with experience handling unique challenges of northern and remote service.',
  serviceHighlights: [
  'Remote community access',
  'Knowledge of territorial courts',
  'Specialized northern service']

},
{
  id: 'nunavut',
  name: 'Nunavut',
  country: 'Canada',
  slug: 'nunavut',
  description:
  'Specialized process serving across Nunavut territory, coordinating service to Iqaluit and remote communities with territorial court expertise.',
  cities: ['Iqaluit', 'Rankin Inlet', 'Arviat', 'Cambridge Bay'],
  whyChoose:
  "Experienced coordination of service across Canada's newest territory with understanding of unique logistical and legal requirements.",
  serviceHighlights: [
  'Territorial coverage',
  'Remote community coordination',
  'Knowledge of Nunavut court system']

},
{
  id: 'yukon',
  name: 'Yukon',
  country: 'Canada',
  slug: 'yukon',
  description:
  'Process serving throughout Yukon territory, including Whitehorse and surrounding communities, with territorial court expertise.',
  cities: ['Whitehorse', 'Dawson City', 'Watson Lake', 'Haines Junction'],
  whyChoose:
  'Yukon-based service with knowledge of territorial court procedures and experience serving remote northern communities.',
  serviceHighlights: [
  'Territory-wide coverage',
  'Northern service expertise',
  'Understanding of Yukon courts']

},

// United States
{
  id: 'alabama',
  name: 'Alabama',
  country: 'United States',
  slug: 'alabama',
  description:
  'Professional process serving throughout Alabama, covering Birmingham, Montgomery, Mobile, and all counties with experienced local agents.',
  cities: ['Birmingham', 'Montgomery', 'Mobile', 'Huntsville', 'Tuscaloosa'],
  whyChoose:
  'Alabama network with knowledge of state and federal court rules serving all 67 counties.',
  serviceHighlights: [
  'Statewide coverage',
  'Federal and state court expertise',
  'Rush service available']

},
{
  id: 'alaska',
  name: 'Alaska',
  country: 'United States',
  slug: 'alaska',
  description:
  'Process serving across Alaska, including Anchorage, Fairbanks, Juneau, and remote communities throughout the state.',
  cities: ['Anchorage', 'Fairbanks', 'Juneau', 'Sitka', 'Ketchikan'],
  whyChoose:
  'Alaska specialists with experience serving remote locations and understanding of state court procedures.',
  serviceHighlights: [
  'Remote area service',
  'Knowledge of Alaska courts',
  'Specialized logistics']

},
{
  id: 'arizona',
  name: 'Arizona',
  country: 'United States',
  slug: 'arizona',
  description:
  'Comprehensive process serving across Arizona, covering Phoenix, Tucson, Mesa, and all major cities with local expertise.',
  cities: ['Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Scottsdale', 'Glendale'],
  whyChoose:
  'Arizona network serving all counties with knowledge of state superior court and justice court rules.',
  serviceHighlights: [
  'Major metro coverage',
  'State and county court expertise',
  'Bilingual service available']

},
{
  id: 'california',
  name: 'California',
  country: 'United States',
  slug: 'california',
  description:
  'Extensive California network covering Los Angeles, San Francisco, San Diego, Sacramento, and all 58 counties with experienced registered process servers.',
  cities: [
  'Los Angeles',
  'San Francisco',
  'San Diego',
  'Sacramento',
  'San Jose',
  'Fresno'],

  whyChoose:
  "California's largest process serving network with registered servers in every county and expertise in state and federal procedures.",
  serviceHighlights: [
  'All 58 counties covered',
  'Registered process servers',
  'Same-day rush service in major cities']

},
{
  id: 'florida',
  name: 'Florida',
  country: 'United States',
  slug: 'florida',
  description:
  'Professional process serving throughout Florida, covering Miami, Tampa, Orlando, Jacksonville, and all counties with certified process servers.',
  cities: [
  'Miami',
  'Tampa',
  'Orlando',
  'Jacksonville',
  'Fort Lauderdale',
  'Tallahassee'],

  whyChoose:
  'Florida network with certified servers in all 67 counties and expertise in state circuit and county court procedures.',
  serviceHighlights: [
  'Statewide certified servers',
  'Knowledge of Florida court rules',
  'Rush service available']

},

// Australia
{
  id: 'new-south-wales',
  name: 'New South Wales',
  country: 'Australia',
  slug: 'new-south-wales',
  description:
  'Process serving across New South Wales, including Sydney, Newcastle, Wollongong, and regional areas with Australian court expertise.',
  cities: [
  'Sydney',
  'Newcastle',
  'Wollongong',
  'Central Coast',
  'Parramatta'],

  whyChoose:
  'NSW network with knowledge of Supreme Court, District Court, and Local Court procedures.',
  serviceHighlights: [
  'Sydney metro and regional coverage',
  'Australian court expertise',
  'Fast turnaround service']

},
{
  id: 'victoria',
  name: 'Victoria',
  country: 'Australia',
  slug: 'victoria',
  description:
  'Professional process serving throughout Victoria, covering Melbourne, Geelong, Ballarat, and all regional areas.',
  cities: ['Melbourne', 'Geelong', 'Ballarat', 'Bendigo', 'Frankston'],
  whyChoose:
  "Victorian agents with expertise in Supreme Court, County Court, and Magistrates' Court service requirements.",
  serviceHighlights: [
  'Melbourne and regional coverage',
  'Knowledge of Victorian courts',
  'Reliable service statewide']

},
{
  id: 'queensland',
  name: 'Queensland',
  country: 'Australia',
  slug: 'queensland',
  description:
  'Comprehensive process serving across Queensland, including Brisbane, Gold Coast, Sunshine Coast, and regional centers.',
  cities: [
  'Brisbane',
  'Gold Coast',
  'Sunshine Coast',
  'Townsville',
  'Cairns'],

  whyChoose:
  'Queensland network serving all regions with understanding of Supreme Court and Magistrates Court procedures.',
  serviceHighlights: [
  'Statewide Queensland coverage',
  'Regional and metro service',
  'Knowledge of QLD court rules']

},
{
  id: 'south-australia',
  name: 'South Australia',
  country: 'Australia',
  slug: 'south-australia',
  description:
  'Process serving throughout South Australia, covering Adelaide, regional cities, and remote areas with local expertise.',
  cities: ['Adelaide', 'Mount Gambier', 'Whyalla', 'Murray Bridge'],
  whyChoose:
  'South Australian agents with knowledge of Supreme Court, District Court, and Magistrates Court requirements.',
  serviceHighlights: [
  'Adelaide metro coverage',
  'Regional SA service',
  'Understanding of SA courts']

},
{
  id: 'western-australia',
  name: 'Western Australia',
  country: 'Australia',
  slug: 'western-australia',
  description:
  'Professional process serving across Western Australia, including Perth, regional centers, and remote communities.',
  cities: ['Perth', 'Fremantle', 'Mandurah', 'Bunbury', 'Geraldton'],
  whyChoose:
  "WA network with expertise serving Australia's largest state including remote and regional areas.",
  serviceHighlights: [
  'Perth and regional coverage',
  'Remote area service',
  'Knowledge of WA court procedures']

},
{
  id: 'tasmania',
  name: 'Tasmania',
  country: 'Australia',
  slug: 'tasmania',
  description:
  'Process serving throughout Tasmania, covering Hobart, Launceston, and all regional areas across the state.',
  cities: ['Hobart', 'Launceston', 'Devonport', 'Burnie'],
  whyChoose:
  'Tasmanian agents with knowledge of Supreme Court and Magistrates Court procedures serving all regions.',
  serviceHighlights: [
  'Statewide Tasmania coverage',
  'Knowledge of TAS courts',
  'Reliable island-wide service']

},

// Europe
{
  id: 'united-kingdom',
  name: 'United Kingdom',
  country: 'Europe',
  slug: 'united-kingdom',
  description:
  'Cross-border process serving throughout the United Kingdom, coordinating service in England, Scotland, Wales, and Northern Ireland through trusted partners.',
  cities: [
  'London',
  'Manchester',
  'Birmingham',
  'Edinburgh',
  'Glasgow',
  'Cardiff',
  'Belfast'],

  whyChoose:
  'UK partner network with expertise in High Court, County Court, and Sheriff Court procedures across all jurisdictions.',
  serviceHighlights: [
  'England, Scotland, Wales, NI coverage',
  'Knowledge of UK court systems',
  'Compliant international service']

},
{
  id: 'ireland',
  name: 'Ireland',
  country: 'Europe',
  slug: 'ireland',
  description:
  'Professional process serving throughout Ireland, coordinating service in Dublin, Cork, Galway, and all counties through experienced Irish partners.',
  cities: ['Dublin', 'Cork', 'Galway', 'Limerick', 'Waterford'],
  whyChoose:
  'Irish partner network with knowledge of High Court, Circuit Court, and District Court service requirements.',
  serviceHighlights: [
  'Republic of Ireland coverage',
  'Understanding of Irish courts',
  'Reliable cross-border coordination']

}];


export const getRegionsByCountry = (country: string): Region[] => {
  return locationsData.filter((region) => region.country === country);
};


export const searchRegions = (query: string, country?: string): Region[] => {
  const lowerQuery = query.toLowerCase();
  let regions = locationsData;

  if (country) {
    regions = regions.filter((r) => r.country === country);
  }

  return regions.filter(
    (region) =>
    region.name.toLowerCase().includes(lowerQuery) ||
    region.cities.some((city) => city.toLowerCase().includes(lowerQuery))
  );
};

// Quick centroid mapping for regions (approximate, used for map previews)
export const regionCenters: Record<string, { lat: number; lng: number }> = {
  'alberta': { lat: 53.9333, lng: -116.5765 },
  'british-columbia': { lat: 53.7267, lng: -127.6476 },
  'manitoba': { lat: 53.7609, lng: -98.8139 },
  'new-brunswick': { lat: 45.2733, lng: -66.0633 },
  'newfoundland-labrador': { lat: 53.1355, lng: -57.6604 },
  'nova-scotia': { lat: 44.6820, lng: -63.7443 },
  'ontario': { lat: 51.2538, lng: -85.3232 },
  'prince-edward-island': { lat: 46.5107, lng: -63.4168 },
  'quebec': { lat: 52.9399, lng: -73.5491 },
  'saskatchewan': { lat: 52.9399, lng: -106.4509 },
  'northwest-territories': { lat: 64.8255, lng: -124.8457 },
  'nunavut': { lat: 70.2998, lng: -83.1076 },
  'yukon': { lat: 64.2823, lng: -135.0000 },
  'alabama': { lat: 32.3182, lng: -86.9023 },
  'alaska': { lat: 64.2008, lng: -149.4937 },
  'arizona': { lat: 34.0489, lng: -111.0937 },
  'california': { lat: 36.7783, lng: -119.4179 },
  'florida': { lat: 27.6648, lng: -81.5158 },
  'new-south-wales': { lat: -31.2532, lng: 146.9211 },
  'victoria': { lat: -37.4713, lng: 144.7852 },
  'queensland': { lat: -20.9176, lng: 142.7028 },
  'south-australia': { lat: -30.0002, lng: 136.2092 },
  'western-australia': { lat: -27.6728, lng: 121.6283 },
  'tasmania': { lat: -42.0409, lng: 146.8087 },
  'united-kingdom': { lat: 55.3781, lng: -3.4360 },
  'ireland': { lat: 53.1424, lng: -7.6921 }
}

// Return region with center merged in (use existing center if present)
export const getRegionBySlug = (slug: string): Region | undefined => {
  const region = locationsData.find((region) => region.slug === slug);
  if (!region) return undefined;
  const center = region.center ?? regionCenters[region.slug];
  return center ? { ...region, center } : region;
};