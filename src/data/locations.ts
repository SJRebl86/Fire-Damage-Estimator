export interface Location {
  slug: string;
  city: string;
  state: string;
  stateAbbr: string;
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  heroSubheading: string;
  description: string;
  serviceArea: string[];
  phone: string;
  phoneHref: string;
}

export const locations: Location[] = [
  {
    slug: 'columbia-sc',
    city: 'Columbia',
    state: 'South Carolina',
    stateAbbr: 'SC',
    metaTitle: 'Property Restoration in Columbia, SC | Edmondson Restoration',
    metaDescription:
      'Edmondson Restoration provides 24/7 emergency property restoration in Columbia, SC. Water, fire, mold & storm damage services. Call (803) 635-4034.',
    heroHeading: 'Columbia, SC Property Restoration',
    heroSubheading:
      'Trusted restoration services for Columbia and the Midlands region. Available 24/7 for emergencies.',
    description:
      'Edmondson Restoration is Columbia\'s trusted property restoration company. Based in the heart of the Midlands, we provide rapid-response water damage, fire damage, mold remediation, and storm damage restoration services to homeowners and businesses throughout the Columbia metro area. Our IICRC-certified technicians are available 24/7 for emergencies.',
    serviceArea: [
      'Downtown Columbia',
      'Forest Acres',
      'Irmo',
      'Lexington',
      'West Columbia',
      'Cayce',
      'Northeast Columbia',
      'St. Andrews',
      'Blythewood',
      'Chapin',
      'Elgin',
      'Hopkins',
    ],
    phone: '(803) 635-4034',
    phoneHref: 'tel:+18036354034',
  },
  {
    slug: 'rock-hill-sc',
    city: 'Rock Hill',
    state: 'South Carolina',
    stateAbbr: 'SC',
    metaTitle: 'Property Restoration in Rock Hill, SC | Edmondson Restoration',
    metaDescription:
      'Professional property restoration in Rock Hill, SC. Water, fire, mold & storm damage services. 24/7 emergency response. Call (803) 635-4034.',
    heroHeading: 'Rock Hill, SC Property Restoration',
    heroSubheading:
      'Professional restoration services for Rock Hill and York County. Fast emergency response.',
    description:
      'Edmondson Restoration proudly serves Rock Hill and the surrounding York County communities with comprehensive property restoration services. Whether you\'re dealing with water damage from a burst pipe, fire and smoke damage, or mold growth, our team of certified professionals is ready to help restore your property. We understand the unique challenges that Rock Hill homeowners face and provide personalized service.',
    serviceArea: [
      'Rock Hill',
      'Fort Mill',
      'Tega Cay',
      'Lake Wylie',
      'York',
      'Clover',
      'Riverview',
      'Newport',
      'Lesslie',
      'India Hook',
    ],
    phone: '(803) 635-4034',
    phoneHref: 'tel:+18036354034',
  },
  {
    slug: 'charlotte-nc',
    city: 'Charlotte',
    state: 'North Carolina',
    stateAbbr: 'NC',
    metaTitle: 'Property Restoration in Charlotte, NC | Edmondson Restoration',
    metaDescription:
      'Property restoration services in Charlotte, NC. Water, fire, mold & storm damage experts. 24/7 emergency service. Call (803) 635-4034.',
    heroHeading: 'Charlotte, NC Property Restoration',
    heroSubheading:
      'Comprehensive restoration services for Charlotte and the surrounding metro area.',
    description:
      'Edmondson Restoration extends our expert property restoration services to Charlotte, NC and the greater Charlotte metropolitan area. Our team of IICRC-certified technicians brings the same level of professionalism and rapid response that has made us a trusted name in the Carolinas. From water and fire damage to mold remediation, we have the expertise and equipment to restore your property.',
    serviceArea: [
      'Uptown Charlotte',
      'South Charlotte',
      'University City',
      'Ballantyne',
      'Matthews',
      'Mint Hill',
      'Pineville',
      'Indian Trail',
      'Weddington',
      'Stallings',
      'Huntersville',
      'Cornelius',
    ],
    phone: '(803) 635-4034',
    phoneHref: 'tel:+18036354034',
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
