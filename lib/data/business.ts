// One place for the facts Google and AI tools read about Vitalis.
export const SITE = 'https://www.vitalishealthcare.com'
export const BUSINESS_ID = `${SITE}/#business`

export const COUNTIES_SERVED = [
  'Montgomery County', "Prince George's County", 'Howard County', 'Baltimore County', 'Baltimore City County',
  'Anne Arundel County', 'Frederick County', 'Washington County', 'Allegany County', "St. Mary's County", 'Somerset County',
]

export const businessSchema = {
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  '@id': BUSINESS_ID,
  name: 'Vitalis HealthCare Services',
  legalName: 'Vitalis Healthcare Services LLC',
  description: 'Family-owned, Maryland-licensed home care agency in Silver Spring. Companion care, personal care, 24-hour and live-in care for older adults. Over 550 clients served since 2015.',
  url: SITE,
  logo: `${SITE}/logo-full.png`,
  image: `${SITE}/logo-full.png`,
  telephone: '+12407166874',
  email: 'team@vitalishealthcare.com',
  foundingDate: '2015',
  founder: { '@type': 'Person', name: 'Okezie Ofoegbu' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '8757 Georgia Avenue, Suite 440',
    addressLocality: 'Silver Spring',
    addressRegion: 'MD',
    postalCode: '20910',
    addressCountry: 'US',
  },
  openingHours: 'Mo-Su 00:00-23:59',
  areaServed: COUNTIES_SERVED.map((name) => ({ '@type': 'AdministrativeArea', name: `${name}, Maryland` })),
  hasCredential: [
    'Maryland Department of Health, Office of Health Care Quality, Residential Service Agency Level 3, License #3879R',
    'CareScout Approved Provider',
  ].map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
  paymentAccepted: 'Maryland Medicaid home care programs, long-term care insurance, private pay',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Home care services',
    itemListElement: [
      ['Companion Care', '/services/companion-care'],
      ['Personal Care', '/services/personal-care'],
      ['24-Hour and Live-In Care', '/services/24-hour-care'],
      ['Medicaid Waiver Home Care', '/services/medicaid-waiver'],
      ['Dementia Care at Home', '/conditions/dementia'],
      ['Cancer Recovery Care', '/conditions/cancer-recovery'],
    ].map(([name, path]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, url: `${SITE}${path}` } })),
  },
}
