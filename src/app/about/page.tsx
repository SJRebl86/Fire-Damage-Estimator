import { Metadata } from 'next';
import Link from 'next/link';
import { PHONE_NUMBER, PHONE_HREF } from '@/lib/constants';
import EmergencyCTA from '@/components/EmergencyCTA';

export const metadata: Metadata = {
  title: 'About Us | Edmondson Restoration',
  description:
    'Learn about Edmondson Restoration — Columbia, SC\'s trusted property restoration company. IICRC certified, locally owned, and committed to restoring your property right.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Edmondson Restoration
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Locally owned and operated, we&apos;re dedicated to restoring
            properties and peace of mind throughout the Carolinas.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Edmondson Restoration was founded with a simple mission: to be the
              company we&apos;d want to call if disaster struck our own homes. Based
              in Columbia, South Carolina, we&apos;ve built our reputation on rapid
              response, quality workmanship, and genuine care for the families
              and businesses we serve.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We understand that property damage is more than just a
              structural issue — it&apos;s a disruption to your life. That&apos;s why we
              approach every project with urgency, transparency, and a
              commitment to getting it right the first time.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Today, our team of IICRC-certified professionals serves
              homeowners and businesses throughout Columbia, Rock Hill, Charlotte,
              and the surrounding communities. From emergency water extraction at
              2 AM to complete fire damage reconstruction, we handle every aspect
              of the restoration process so you can focus on what matters most.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            What Sets Us Apart
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: 'Rapid Response',
                description:
                  'Our 24/7 emergency team responds within 60 minutes. We know that in restoration, every minute counts.',
              },
              {
                title: 'Certified Expertise',
                description:
                  'Our technicians hold IICRC certifications in water restoration, fire restoration, and mold remediation.',
              },
              {
                title: 'Full-Service Restoration',
                description:
                  'From initial emergency response through final reconstruction, we manage the entire process under one roof.',
              },
              {
                title: 'Insurance Advocates',
                description:
                  'We work directly with your insurance company, providing detailed documentation to help maximize your claim.',
              },
              {
                title: 'Local Commitment',
                description:
                  'As a locally owned company, we have a personal stake in the communities we serve. Our reputation is everything.',
              },
              {
                title: 'Advanced Technology',
                description:
                  'We invest in the latest restoration equipment and techniques to deliver superior results on every project.',
              },
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding">
        <div className="container-custom text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Certifications & Standards
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            We maintain the highest industry certifications to ensure quality
            and professionalism on every project.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'IICRC Certified',
              'Water Restoration',
              'Fire Restoration',
              'Mold Remediation',
            ].map((cert) => (
              <div
                key={cert}
                className="bg-primary-50 rounded-lg p-4 text-primary-700 font-medium text-sm"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <EmergencyCTA />

      {/* Contact CTA */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center max-w-2xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Whether you&apos;re facing an emergency or planning a restoration
            project, we&apos;re here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-lg py-3 px-8">
              Get a Free Estimate
            </Link>
            <a href={PHONE_HREF} className="btn-secondary text-lg py-3 px-8">
              Call {PHONE_NUMBER}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
