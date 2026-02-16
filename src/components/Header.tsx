'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE_NAME, PHONE_NUMBER, PHONE_HREF } from '@/lib/constants';
import { services } from '@/data/services';
import { locations } from '@/data/locations';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <>
      {/* Emergency Top Bar */}
      <div className="bg-emergency text-white text-center py-2 px-4 text-sm font-medium">
        <a href={PHONE_HREF} className="hover:underline">
          24/7 Emergency Service — Call {PHONE_NUMBER}
        </a>
      </div>

      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container-custom flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <div>
              <span className="text-xl font-bold text-primary-900 block leading-tight">
                Edmondson
              </span>
              <span className="text-xs text-primary-600 font-medium tracking-wider uppercase">
                Restoration
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="text-gray-700 hover:text-primary-500 font-medium transition-colors flex items-center">
                Services
                <svg
                  className="ml-1 w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 w-64 bg-white shadow-lg rounded-lg py-2 mt-1">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-500 transition-colors"
                    >
                      <span className="mr-2">{service.icon}</span>
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setLocationsOpen(true)}
              onMouseLeave={() => setLocationsOpen(false)}
            >
              <button className="text-gray-700 hover:text-primary-500 font-medium transition-colors flex items-center">
                Locations
                <svg
                  className="ml-1 w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {locationsOpen && (
                <div className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-lg py-2 mt-1">
                  {locations.map((location) => (
                    <Link
                      key={location.slug}
                      href={`/locations/${location.slug}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-500 transition-colors"
                    >
                      {location.city}, {location.stateAbbr}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Blog
            </Link>

            <Link
              href="/about"
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href={PHONE_HREF} className="btn-emergency text-sm py-2 px-4">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              {PHONE_NUMBER}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <Link
                href="/"
                className="block py-2 text-gray-700 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>

              <div>
                <p className="py-2 text-gray-500 text-sm font-semibold uppercase tracking-wider">
                  Services
                </p>
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="block py-2 pl-4 text-gray-700"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="mr-2">{service.icon}</span>
                    {service.shortTitle}
                  </Link>
                ))}
              </div>

              <div>
                <p className="py-2 text-gray-500 text-sm font-semibold uppercase tracking-wider">
                  Locations
                </p>
                {locations.map((location) => (
                  <Link
                    key={location.slug}
                    href={`/locations/${location.slug}`}
                    className="block py-2 pl-4 text-gray-700"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {location.city}, {location.stateAbbr}
                  </Link>
                ))}
              </div>

              <Link
                href="/blog"
                className="block py-2 text-gray-700 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <Link
                href="/about"
                className="block py-2 text-gray-700 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block py-2 text-gray-700 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>

              <a
                href={PHONE_HREF}
                className="btn-emergency w-full text-center mt-4"
              >
                Call {PHONE_NUMBER}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
