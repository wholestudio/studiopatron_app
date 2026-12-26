import type { Metadata } from 'next';
import { Cormorant_Garamond, Figtree, Inter, Jost } from 'next/font/google';
import type { ReactNode } from 'react';

import { ClosingCtaSection } from '@/app/home/closing-cta-section';
import { FaqSection } from '@/app/home/faq-section';
import { Footer } from '@/shared/components/footer';
import { AnnouncementBar } from '@/shared/components/announcement-bar';
import { Header } from '@/shared/components/header';
import { Main } from '@/shared/components/layout/main';
import { SkipLink } from '@/shared/components/layout/skip-link';
import { AppProviders } from '@/shared/components/providers/app-providers';
import { getSiteUrl } from '@/infra/config/env';
import { siteConfig } from '@/infra/config/site';
import { JsonLdScript, organizationJsonLd, websiteJsonLd } from '@/infra/seo';

import './globals.css';

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-figtree',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={siteConfig.language}
      className={`${figtree.variable} ${cormorant.variable} ${jost.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="bg-paper text-ink flex min-h-full flex-col font-sans">
        <AppProviders>
          <JsonLdScript data={[websiteJsonLd(), organizationJsonLd()]} />
          <SkipLink />
          <AnnouncementBar />
          <Header />
          <Main>
            {children}
            <FaqSection />
            <ClosingCtaSection />
          </Main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
