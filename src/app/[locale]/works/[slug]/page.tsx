import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { MonographDetail } from '@/components/works/MonographDetail';
import { getAdjacentWorks, getAllWorks, getWorkBySlug } from '@/data/repository';
import { isAppLocale, routing } from '@/i18n/routing';
import { buildCreativeWorkJsonLd, buildLocaleAlternates, serializeJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return getAllWorks().map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  const work = getWorkBySlug(slug);

  if (!work) {
    return {};
  }

  return {
    title: work[resolvedLocale].title,
    description: work[resolvedLocale].summary,
    alternates: buildLocaleAlternates(resolvedLocale, `works/${work.slug}`),
    openGraph: {
      images: [work.coverPlate.src],
    },
  };
}

export default async function WorkMonographPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);

  const work = getWorkBySlug(slug);
  if (!work) {
    notFound();
  }

  const t = await getTranslations({ locale: resolvedLocale, namespace: 'works' });
  const { previous, next } = getAdjacentWorks(slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildCreativeWorkJsonLd(work, resolvedLocale)),
        }}
      />
      <MonographDetail
        locale={resolvedLocale}
        work={work}
        previous={previous}
        next={next}
        copy={{
          backToIndex: t('backToIndex'),
          specLocation: t('specLocation'),
          specYear: t('specYear'),
          specInstitution: t('specInstitution'),
          specRole: t('specRole'),
          specArea: t('specArea'),
          specCoordinates: t('specCoordinates'),
          specMaterials: t('specMaterials'),
          chapterContext: t('chapterContext'),
          chapterDirection: t('chapterDirection'),
          chapterMaterial: t('chapterMaterial'),
          chapterImpact: t('chapterImpact'),
          platePrefix: t('platePrefix'),
          photoCredit: t('photoCredit'),
          previousWork: t('previousWork'),
          nextWork: t('nextWork'),
          endOfCatalog: t('endOfCatalog'),
        }}
      />
    </>
  );
}
