import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { Navigation } from '@/components/ui/Navigation';

export const metadata: Metadata = {
  title: 'SEO Simulation - How Search Engines Work',
  description: 'Interactive Search Engine Simulation - Learn how Google crawls, indexes, and ranks websites with real-time visualizations.',
  keywords: ['search engine', 'simulation', 'SEO', 'crawling', 'indexing', 'ranking', 'Googlebot', 'educational'],
  openGraph: {
    title: 'SEO Simulation - How Search Engines Work',
    description: 'Interactive Search Engine Simulation with real-time visualizations',
    type: 'website',
    locale: 'en_US',
    siteName: 'SEO Simulation',
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'SEO Simulation',
  description: 'Interactive Search Engine Simulation - Learn how Google crawls, indexes, and ranks websites',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'All',
  browserRequirements: 'Requires JavaScript',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen">
        <ThemeProvider>
          <LanguageProvider>
            <Navigation />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
