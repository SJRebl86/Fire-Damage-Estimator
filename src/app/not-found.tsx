import Link from 'next/link';
import { PHONE_NUMBER, PHONE_HREF } from '@/lib/constants';

export default function NotFound() {
  return (
    <section className="section-padding">
      <div className="container-custom text-center max-w-2xl">
        <h1 className="text-6xl font-bold text-primary-500 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 text-lg mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <a href={PHONE_HREF} className="btn-emergency">
            Call {PHONE_NUMBER}
          </a>
        </div>
      </div>
    </section>
  );
}
