import { getTranslations, setRequestLocale } from 'next-intl/server';
import { isAppLocale, routing } from '@/i18n/routing';

export default async function JourneyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'pages.journey' });

  return (
    <section className="mx-auto max-w-[1380px] px-4 py-12 sm:px-8 md:py-20">
      <h1 className="font-display text-4xl font-medium text-ink sm:text-6xl">{t('title')}</h1>
      <p className="prose-reading mt-4 max-w-2xl text-stone">{t('description')}</p>
    </section>
  );
}
