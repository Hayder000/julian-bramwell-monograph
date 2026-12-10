import { getTranslations, setRequestLocale } from 'next-intl/server';
import { isAppLocale, routing } from '@/i18n/routing';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'pages.home' });

  return (
    <section className="mx-auto max-w-[1380px] px-4 py-12 sm:px-8 md:py-20">
      <h1 className="font-display max-w-4xl text-4xl font-medium tracking-tight text-ink sm:text-6xl">
        {t('headline')}
      </h1>
      <p className="prose-reading mt-6 max-w-2xl text-stone">{t('subline')}</p>
    </section>
  );
}
