import type { Metadata, Viewport } from 'next';
import {
  Amiri,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Sans_Arabic,
} from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Footer } from '@/components/layout/Footer';
import { Masthead } from '@/components/layout/Masthead';
import { isAppLocale, routing } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { buildLocaleAlternates, buildPersonJsonLd, getSiteUrl, serializeJsonLd } from '@/lib/seo';
import '../globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
  preload: false,
});

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
  preload: false,
});

const ibmSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-sans',
  display: 'swap',
  preload: false,
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500'],
  variable: '--font-ibm-arabic',
  display: 'swap',
  preload: false,
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
  preload: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F4F1EA',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'meta' });

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: t('defaultTitle'),
      template: `%s | ${t('siteName')}`,
    },
    description: t('defaultDescription'),
    alternates: buildLocaleAlternates(resolvedLocale, ''),
    openGraph: {
      type: 'website',
      locale: resolvedLocale === 'ar' ? 'ar_JO' : 'en_GB',
      title: t('defaultTitle'),
      description: t('defaultDescription'),
      images: ['/images/hero-studio.jpg'],
    },
    icons: {
      icon: '/favicon.svg',
    },
    formatDetection: {
      telephone: false,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const tMeta = await getTranslations({ locale, namespace: 'meta' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tFooter = await getTranslations({ locale, namespace: 'footer' });

  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html
      lang={locale}
      dir={dir}
      data-locale={locale}
      className={cn(
        cormorant.variable,
        amiri.variable,
        ibmSans.variable,
        ibmArabic.variable,
        ibmMono.variable,
      )}
    >
      <body className="flex min-h-dvh flex-col bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(buildPersonJsonLd(locale)),
          }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Masthead
            locale={locale}
            labels={{
              skipToContent: tNav('skipToContent'),
              siteName: tMeta('siteName'),
              folioTag: tNav('folioTag'),
              coordinates: tNav('coordinates'),
              londonCode: tNav('londonCode'),
              ammanCode: tNav('ammanCode'),
              home: tNav('home'),
              works: tNav('works'),
              journey: tNav('journey'),
              writing: tNav('writing'),
              contact: tNav('contact'),
              menuOpen: tNav('menuOpen'),
              menuClose: tNav('menuClose'),
              menuTitle: tNav('menuTitle'),
              menuSubtitle: tNav('menuSubtitle'),
              switchToOther: tNav('switchToOther'),
              switchAriaLabel: tNav('switchAriaLabel'),
            }}
          />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer
            locale={locale}
            labels={{
              siteName: tMeta('siteName'),
              practiceHeading: tFooter('practiceHeading'),
              practiceSummary: tFooter('practiceSummary'),
              londonLabel: tFooter('londonLabel'),
              londonAddress: tFooter('londonAddress'),
              ammanLabel: tFooter('ammanLabel'),
              ammanAddress: tFooter('ammanAddress'),
              indexHeading: tFooter('indexHeading'),
              correspondenceHeading: tFooter('correspondenceHeading'),
              demoEmail: tFooter('demoEmail'),
              demoPhone: tFooter('demoPhone'),
              demoNotice: tFooter('demoNotice'),
              attribution: tFooter('attribution'),
              colophon: tFooter('colophon'),
              home: tNav('home'),
              works: tNav('works'),
              journey: tNav('journey'),
              writing: tNav('writing'),
              contact: tNav('contact'),
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
