import type { Metadata, Viewport } from 'next';
import { Inter, Poppins, Space_Grotesk } from 'next/font/google';

import { CustomCursor } from '@/components/layout/CustomCursor';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { StructuredData } from '@/components/ui/StructuredData';
import { SITE } from '@/content/site';
import { BRAND } from '@/lib/brand';
import { organizationSchema, websiteSchema } from '@/lib/schema';
import { siteUrl } from '@/lib/seo';

import './globals.css';

// Self-hosted at build time — no external font request is made at runtime.
const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

// The wordmark is set in Poppins Bold. It is loaded only so the logo lockup
// renders as real text instead of a bitmap — it is not used for page copy.
const brand = Poppins({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-brand',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'GrowSpot — Digital Growth Agency in Bangalore',
  description:
    'GrowSpot finds where your online growth is leaking and builds one coordinated system across brand, website and marketing to generate qualified enquiries.',
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: { telephone: true, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export const viewport: Viewport = {
  themeColor: BRAND.navy,
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${brand.variable}`}>
      <body className="min-h-screen bg-paper">
        <StructuredData schema={[organizationSchema(), websiteSchema()]} />
        <SmoothScroll>
          <CustomCursor />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
