import type { Metadata } from 'next';
import type { WorkMonograph, WritingEntry } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';

const FALLBACK_SITE_URL = 'https://bramwell-monograph.pages.dev';

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return FALLBACK_SITE_URL;
  return configured.replace(/\/+$/, '');
}

export function normalizeLocalizedPath(locale: AppLocale, routePath: string): string {
  const cleaned = routePath.replace(/^\/+|\/+$/g, '');
  return cleaned ? `/${locale}/${cleaned}/` : `/${locale}/`;
}

export function buildLocaleAlternates(
  locale: AppLocale,
  routePath: string,
): Metadata['alternates'] {
  const origin = getSiteUrl();
  const enPath = normalizeLocalizedPath('en', routePath);
  const arPath = normalizeLocalizedPath('ar', routePath);
  const canonicalPath = locale === 'ar' ? arPath : enPath;

  return {
    canonical: `${origin}${canonicalPath}`,
    languages: {
      en: `${origin}${enPath}`,
      ar: `${origin}${arPath}`,
      'x-default': `${origin}${enPath}`,
    },
  };
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildPersonJsonLd(locale: AppLocale): Record<string, unknown> {
  const origin = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: locale === 'ar' ? 'جوليان برامويل' : 'Julian Bramwell',
    alternateName: locale === 'ar' ? 'Julian Bramwell' : 'جوليان برامويل',
    jobTitle:
      locale === 'ar'
        ? 'معماري ومصمم معارض ومخطط استراتيجيات ثقافية'
        : 'Architect, Exhibition Designer & Cultural Strategist',
    url: `${origin}/${locale}/`,
    knowsLanguage: ['en', 'ar'],
    workLocation: [
      {
        '@type': 'Place',
        name: 'Clerkenwell, London',
      },
      {
        '@type': 'Place',
        name: 'Jabal Al-Weibdeh, Amman',
      },
    ],
  };
}

export function buildCreativeWorkJsonLd(
  work: WorkMonograph,
  locale: AppLocale,
): Record<string, unknown> {
  const origin = getSiteUrl();
  const localized = work[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: localized.title,
    description: localized.summary,
    dateCreated: work.year,
    inLanguage: locale,
    url: `${origin}/${locale}/works/${work.slug}/`,
    image: `${origin}${work.coverPlate.src}`,
    creator: {
      '@type': 'Person',
      name: locale === 'ar' ? 'جوليان برامويل' : 'Julian Bramwell',
    },
    locationCreated: {
      '@type': 'Place',
      name: localized.location,
    },
  };
}

export function buildArticleJsonLd(
  entry: WritingEntry,
  locale: AppLocale,
): Record<string, unknown> {
  const origin = getSiteUrl();
  const localized = entry[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: localized.title,
    description: localized.deck,
    datePublished: entry.dateISO,
    inLanguage: locale,
    url: `${origin}/${locale}/writing/${entry.slug}/`,
    author: {
      '@type': 'Person',
      name: locale === 'ar' ? 'جوليان برامويل' : 'Julian Bramwell',
    },
    publisher: {
      '@type': 'Organization',
      name: localized.venue,
    },
  };
}
