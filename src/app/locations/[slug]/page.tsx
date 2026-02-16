import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locations, getLocationBySlug } from '@/data/locations';
import { services } from '@/data/services';
import { PHONE_HREF, SITE_NAME } from '@/lib/constants';
import ContactForm from '@/components/ContactForm';
import EmergencyCTA from '@/components/EmergencyCTA';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const location = getLocationBySlug(params.slug);
  if (!location) return {};

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
    },
  };
}

export default function LocationPage({ params }: Props) {
  const location = getLocationBySlug(params.slug);
  if (!location) notFound();

  const otherLocations = locations.filter((l) => l.slug !== location.slug);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {location.heroHeading}
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              {location.heroSubheading}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={location.phoneHref}
                className="btn-emergency text-lg py-3 px-6"
              >
                Call {location.phone}
              </a>
              <Link
                href="/contact"
                className="btn-secondary border-white text-white hover:bg-white hover:text-primary-900 py-3 px-6"
              >
                Get Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About This Location */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Restoration Services in {location.city}, {location.stateAbbr}
              </h2>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                {location.description}
              </p>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {location.serviceArea.map((area) => (
                  <div key={area} className="flex items-center">
                    <svg
                      className="w-4 h-4 text-primary-500 mr-2 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="text-gray-700 text-sm">{area}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <ContactForm
                formName={`location-${location.slug}`}
                title={`Contact Us in ${location.city}`}
                subtitle="Get a free estimate for your restoration project."
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Services Available in {location.city}
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We offer a full range of property restoration services in{' '}
            {location.city}, {location.stateAbbr}.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-primary-300 transition-all"
              >
                <div className="text-3xl mb-3">{service.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">
                  {service.shortTitle}
                </h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <EmergencyCTA />

      {/* Other Locations */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Other Service Areas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {otherLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-md hover:border-primary-300 transition-all"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {loc.city}, {loc.stateAbbr}
                </h3>
                <p className="text-primary-500 text-sm mt-1">View Service Area</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
