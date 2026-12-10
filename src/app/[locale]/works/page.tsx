import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { WorksCatalog } from '@/components/works/WorksCatalog';
import { getAllWorks } from '@/data/repository';
import { isAppLocale, routing } from '@/i18n/routing';
import { buildLocaleAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'pages.works' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: buildLocaleAlternates(resolvedLocale, 'works'),
  };
}

export default async function WorksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);

  const t = await getTranslations({ locale: resolvedLocale, namespace: 'works' });
  const works = getAllWorks();

  return (
    <WorksCatalog
      locale={resolvedLocale}
      works={works}
      copy={{
        kicker: t('kicker'),
        title: t('title'),
        description: t('description'),
        filterAll: t('filterAll'),
        filterArchitecture: t('filterArchitecture'),
        filterExhibition: t('filterExhibition'),
        filterStrategy: t('filterStrategy'),
        countTemplate: t('countLabel'),
        emptyState: t('emptyState'),
        resetFilter: t('resetFilter'),
        openMonograph: t('openMonograph'),
      }}
    />
  );
}
