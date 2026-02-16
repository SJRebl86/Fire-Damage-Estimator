import { PHONE_NUMBER, PHONE_HREF } from '@/lib/constants';

export default function EmergencyCTA() {
  return (
    <section className="bg-emergency text-white section-padding">
      <div className="container-custom text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Emergency? We&apos;re Here 24/7
        </h2>
        <p className="text-xl mb-8 text-red-100 max-w-2xl mx-auto">
          Water damage, fire damage, or storm damage won&apos;t wait — and neither do
          we. Our emergency team responds within 60 minutes.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center rounded-lg bg-white text-emergency px-8 py-4 text-xl font-bold transition-colors hover:bg-gray-100"
          >
            <svg
              className="w-6 h-6 mr-3"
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
            Call {PHONE_NUMBER}
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg border-2 border-white px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white hover:text-emergency"
          >
            Request Free Estimate
          </a>
        </div>
      </div>
    </section>
  );
}
