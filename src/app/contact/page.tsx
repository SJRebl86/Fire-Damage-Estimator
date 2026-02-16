import { Metadata } from 'next';
import {
  PHONE_NUMBER,
  PHONE_HREF,
  EMAIL,
  ADDRESS,
  BUSINESS_HOURS,
} from '@/lib/constants';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | Get a Free Restoration Estimate',
  description:
    'Contact Edmondson Restoration for a free property restoration estimate. Available 24/7 for emergencies. Call (803) 635-4034 or fill out our online form.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Get a free estimate or request emergency service. We&apos;re here to
            help 24/7.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h2>

              <div className="space-y-6">
                {/* Emergency */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-semibold text-red-800 mb-1">
                    Emergency Service
                  </h3>
                  <p className="text-red-700 text-sm mb-2">
                    Available 24/7 for water, fire, and storm damage
                  </p>
                  <a
                    href={PHONE_HREF}
                    className="text-xl font-bold text-red-600 hover:text-red-800 transition-colors"
                  >
                    {PHONE_NUMBER}
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-500 mr-3 mt-0.5"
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
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <a
                      href={PHONE_HREF}
                      className="text-gray-600 hover:text-primary-500"
                    >
                      {PHONE_NUMBER}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-500 mr-3 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-gray-600 hover:text-primary-500"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-500 mr-3 mt-0.5"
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
                  <div>
                    <h3 className="font-semibold text-gray-900">Office</h3>
                    <p className="text-gray-600">
                      {ADDRESS.street}
                      <br />
                      {ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-500 mr-3 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-gray-900">Hours</h3>
                    <p className="text-gray-600">{BUSINESS_HOURS.office}</p>
                    <p className="text-red-600 font-medium">
                      {BUSINESS_HOURS.emergency}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm
                formName="contact-page"
                title="Send Us a Message"
                subtitle="Fill out the form below and we'll get back to you within 24 hours. For emergencies, please call us directly."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
