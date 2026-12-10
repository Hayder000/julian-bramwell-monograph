import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildLocaleAlternates } from '@/lib/seo';
import { ManifestoBand } from '@/components/home/ManifestoBand';
import { OpeningHero } from '@/components/home/OpeningHero';
import { RecognitionLedger } from '@/components/home/RecognitionLedger';
import { SelectedWorksIndex } from '@/components/home/SelectedWorksIndex';
import {
  getAllWorks,
  getHeroPortraitPlate,
  getHeroStudioPlate,
  getRecognitionLedger,
} from '@/data/repository';
import { isAppLocale, routing } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'meta' });

  return {
    title: t('defaultTitle'),
    description: t('defaultDescription'),
    alternates: buildLocaleAlternates(resolvedLocale, ''),
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);

  const tHome = await getTranslations({ locale: resolvedLocale, namespace: 'home' });
  const tWorks = await getTranslations({ locale: resolvedLocale, namespace: 'works' });

  const heroPlate = getHeroPortraitPlate();
  const manifestoPlate = getHeroStudioPlate();
  const works = getAllWorks();
  const recognition = getRecognitionLedger();

  return (
    <>
      <OpeningHero
        locale={resolvedLocale}
        plate={heroPlate}
        copy={{
          roleLine: tHome('roleLine'),
          headline: tHome('headline'),
          subline: tHome('subline'),
          heroPlateLabel: tHome('heroPlateLabel'),
          primaryAction: tHome('primaryAction'),
          secondaryAction: tHome('secondaryAction'),
        }}
      />

      <SelectedWorksIndex
        locale={resolvedLocale}
        works={works}
        copy={{
          kicker: tHome('worksIndexKicker'),
          heading: tHome('worksIndexHeading'),
          hint: tHome('worksIndexHint'),
          openMonograph: tHome('openMonograph'),
          disciplineLabels: {
            architecture: tWorks('filterArchitecture'),
            exhibition: tWorks('filterExhibition'),
            strategy: tWorks('filterStrategy'),
          },
        }}
      />

      <ManifestoBand
        locale={resolvedLocale}
        plate={manifestoPlate}
        copy={{
          kicker: tHome('manifestoKicker'),
          heading: tHome('manifestoHeading'),
          bodyPrimary: tHome('manifestoBodyPrimary'),
          bodySecondary: tHome('manifestoBodySecondary'),
          plateLabel: tHome('manifestoPlateLabel'),
          linkLabel: tHome('manifestoLink'),
        }}
      />

      <RecognitionLedger
        locale={resolvedLocale}
        entries={recognition}
        copy={{
          kicker: tHome('recognitionKicker'),
          heading: tHome('recognitionHeading'),
          yearCol: tHome('recognitionYearCol'),
          titleCol: tHome('recognitionTitleCol'),
          placeCol: tHome('recognitionPlaceCol'),
          roleCol: tHome('recognitionRoleCol'),
        }}
      />
    </>
  );
}
