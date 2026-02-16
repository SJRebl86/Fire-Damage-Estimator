import Link from 'next/link';
import {
  SITE_NAME,
  PHONE_NUMBER,
  PHONE_HREF,
  EMAIL,
  ADDRESS,
  BUSINESS_HOURS,
} from '@/lib/constants';
import { services } from '@/data/services';
import { locations } from '@/data/locations';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary-900 font-bold text-lg">E</span>
              </div>
              <div>
                <span className="text-lg font-bold block leading-tight">
                  Edmondson
                </span>
                <span className="text-xs text-primary-300 font-medium tracking-wider uppercase">
                  Restoration
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Professional property restoration services serving Columbia, SC
              and the surrounding Carolinas region. Available 24/7 for
              emergencies.
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <p>{ADDRESS.street}</p>
              <p>
                {ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}
              </p>
              <p>
                <a
                  href={PHONE_HREF}
                  className="hover:text-white transition-colors"
                >
                  {PHONE_NUMBER}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  {EMAIL}
                </a>
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Service Areas</h3>
            <ul className="space-y-2 text-sm">
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link
                    href={`/locations/${location.slug}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {location.city}, {location.stateAbbr}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-lg font-semibold mt-6 mb-4">Hours</h3>
            <div className="text-sm text-gray-300 space-y-1">
              <p className="text-accent-400 font-semibold">
                {BUSINESS_HOURS.emergency}
              </p>
              <p>{BUSINESS_HOURS.office}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={PHONE_HREF}
                  className="text-accent-400 hover:text-accent-300 font-semibold transition-colors"
                >
                  Emergency: {PHONE_NUMBER}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-700 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
            | Serving Columbia, SC | Rock Hill, SC | Charlotte, NC
          </p>
        </div>
      </div>
    </footer>
  );
}
