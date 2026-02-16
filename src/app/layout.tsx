import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SchemaMarkup from '@/components/SchemaMarkup';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | 24/7 Property Restoration in Columbia, SC`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Edmondson Restoration provides 24/7 emergency property restoration services in Columbia, SC. Water damage, fire damage, mold remediation, storm damage & more. Call (803) 635-4034.',
  keywords: [
    'property restoration',
    'water damage restoration',
    'fire damage restoration',
    'mold remediation',
    'storm damage',
    'Columbia SC',
    'Rock Hill SC',
    'Charlotte NC',
    'emergency restoration',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | 24/7 Property Restoration in Columbia, SC`,
    description:
      'Professional property restoration services including water damage, fire damage, mold remediation, and storm damage restoration.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <SchemaMarkup />
      </head>
      <body className="font-sans min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
