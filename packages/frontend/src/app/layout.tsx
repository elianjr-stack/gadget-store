import React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import Providers from '../components/Providers';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MobileNav from '../components/MobileNav';
import WhatsAppButton from '../components/WhatsAppButton';
import CompareDrawer from '../components/CompareDrawer';
import ProductQuickView from '../components/ProductQuickView';

export const metadata: Metadata = {
  title: {
    default: 'Zynox Gadgets | Premier Tech & Gadget Destination in Bangladesh',
    template: '%s | Zynox Gadgets',
  },
  description:
    'Zynox Gadgets is Bangladesh’s premier tech store for 100% authentic smartphones, smartwatches, earbuds, laptops, chargers, and gadgets with official warranty and nationwide cash on delivery.',
  keywords: [
    'Zynox Gadgets',
    'Zynox Gadget',
    'Zynox Gadgets BD',
    'Zynox Tech Store',
    'gadget store bangladesh',
    'apple gadgets bd',
    'smartphones bd',
    'smart watch price in bangladesh',
    'iphone 15 pro max price in bangladesh',
    'bKash online payment gadgets',
  ],
  authors: [{ name: 'Zynox Gadgets' }],
  creator: 'Zynox Gadgets',
  publisher: 'Zynox Gadgets',
  metadataBase: new URL('https://zynoxgadgets.netlify.app'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Zynox Gadgets | Premier Tech & Gadget Destination in Bangladesh',
    description: 'Premier gadget shopping in Bangladesh. 100% genuine products with official brand warranties.',
    type: 'website',
    locale: 'en_BD',
    siteName: 'Zynox Gadgets',
    url: 'https://zynoxgadgets.netlify.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zynox Gadgets | Premier Tech & Gadget Destination in Bangladesh',
    description: 'Premier gadget shopping in Bangladesh. 100% genuine products with official brand warranties.',
  },
  verification: {
    google: '8WUCtdyAC5fElLcwModx-3Nz0UU8qFUsD5C7mFDiZn0',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://zynoxgadgets.netlify.app/#organization',
      name: 'Zynox Gadgets',
      alternateName: ['Zynox Gadgets BD', 'Zynox Tech', 'Zynox'],
      url: 'https://zynoxgadgets.netlify.app',
      logo: 'https://zynoxgadgets.netlify.app/logo.svg',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+880 1634-681661',
        email: 'jubayer.it@gmail.com',
        contactType: 'customer service',
        areaServed: 'BD',
        availableLanguage: ['en', 'bn'],
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Zynox Tower, Level 4, Dhanmondi 27',
        addressLocality: 'Dhaka',
        postalCode: '1209',
        addressCountry: 'BD',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://zynoxgadgets.netlify.app/#website',
      url: 'https://zynoxgadgets.netlify.app',
      name: 'Zynox Gadgets',
      description: 'Premier Tech & Gadget Destination in Bangladesh',
      publisher: {
        '@id': 'https://zynoxgadgets.netlify.app/#organization',
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://zynoxgadgets.netlify.app/search?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: '#4F46E5',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <meta name="google-site-verification" content="8WUCtdyAC5fElLcwModx-3Nz0UU8qFUsD5C7mFDiZn0" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col antialiased selection:bg-primary-500 selection:text-white">
        <Providers>
          <Header />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6">
            {children}
          </main>
          <Footer />
          <MobileNav />
          <CompareDrawer />
          <WhatsAppButton />
          <ProductQuickView />
        </Providers>
      </body>
    </html>
  );
}
