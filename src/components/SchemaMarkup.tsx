import {
  SITE_NAME,
  SITE_URL,
  PHONE_NUMBER,
  EMAIL,
  ADDRESS,
} from '@/lib/constants';

export default function SchemaMarkup() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': SITE_URL,
    name: SITE_NAME,
    description:
      'Professional property restoration services including water damage, fire damage, mold remediation, and storm damage restoration in Columbia, SC.',
    url: SITE_URL,
    telephone: PHONE_NUMBER,
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.state,
      postalCode: ADDRESS.zip,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '34.0007',
      longitude: '-81.0348',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
        ],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
        description: '24/7 Emergency Services',
      },
    ],
    areaServed: [
      {
        '@type': 'City',
        name: 'Columbia',
        containedInPlace: {
          '@type': 'State',
          name: 'South Carolina',
        },
      },
      {
        '@type': 'City',
        name: 'Rock Hill',
        containedInPlace: {
          '@type': 'State',
          name: 'South Carolina',
        },
      },
      {
        '@type': 'City',
        name: 'Charlotte',
        containedInPlace: {
          '@type': 'State',
          name: 'North Carolina',
        },
      },
    ],
    serviceType: [
      'Water Damage Restoration',
      'Fire Damage Restoration',
      'Mold Remediation',
      'Storm Damage Restoration',
      'Reconstruction Services',
      'Air Duct Cleaning',
    ],
    priceRange: '$$',
    image: `${SITE_URL}/og-image.jpg`,
    sameAs: [
      'https://facebook.com/edmondsonrestoration',
      'https://g.page/edmondsonrestoration',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
