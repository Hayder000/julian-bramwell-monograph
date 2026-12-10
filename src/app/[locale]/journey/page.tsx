import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JourneyArc } from '@/components/journey/JourneyArc';
import { getHeroScalePlate, getJourneyChapters } from '@/data/repository';
import { isAppLocale, routing } from '@/i18n/routing';
import { buildLocaleAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'pages.journey' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: buildLocaleAlternates(resolvedLocale, 'journey'),
  };
}

export default async function JourneyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);

  const t = await getTranslations({ locale: resolvedLocale, namespace: 'journey' });
  const chapters = getJourneyChapters();
  const plate = getHeroScalePlate();

  return (
    <JourneyArc
      locale={resolvedLocale}
      chapters={chapters}
      plate={plate}
      copy={{
        kicker: t('kicker'),
        title: t('title'),
        description: t('description'),
        jumpLabel: t('jumpLabel'),
        typeLabels: {
          practice: t('typePractice'),
          exhibition: t('typeExhibition'),
          teaching: t('typeTeaching'),
          recognition: t('typeRecognition'),
        },
      }}
    />
  );
}
