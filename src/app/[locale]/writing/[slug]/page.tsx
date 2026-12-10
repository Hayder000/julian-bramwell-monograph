import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { EssayReader } from '@/components/writing/EssayReader';
import { getAllWritingEntries, getWritingBySlug } from '@/data/repository';
import { isAppLocale, routing } from '@/i18n/routing';
import { buildArticleJsonLd, buildLocaleAlternates, serializeJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return getAllWritingEntries().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  const entry = getWritingBySlug(slug);

  if (!entry) return {};

  return {
    title: entry[resolvedLocale].title,
    description: entry[resolvedLocale].deck,
    alternates: buildLocaleAlternates(resolvedLocale, `writing/${entry.slug}`),
  };
}

export default async function WritingDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);

  const entry = getWritingBySlug(slug);
  if (!entry) {
    notFound();
  }

  const all = getAllWritingEntries();
  const idx = all.findIndex((item) => item.slug === slug);
  const previous = idx > 0 ? (all[idx - 1] ?? null) : null;
  const next = idx < all.length - 1 ? (all[idx + 1] ?? null) : null;

  const tWriting = await getTranslations({ locale: resolvedLocale, namespace: 'writing' });
  const tWorks = await getTranslations({ locale: resolvedLocale, namespace: 'works' });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildArticleJsonLd(entry, resolvedLocale)),
        }}
      />
      <EssayReader
        locale={resolvedLocale}
        entry={entry}
        previous={previous}
        next={next}
        copy={{
          backToWriting: tWriting('backToWriting'),
          kindLabel: entry.kind === 'essay' ? tWriting('kindEssay') : tWriting('kindLecture'),
          minutesLabel: tWriting('minutesRead', { minutes: entry.readingMinutes }),
          citationLabel: tWriting('citationLabel'),
          footnotesHeading: tWriting('footnotesHeading'),
          returnToText: tWriting('returnToText'),
          previousWork: tWorks('previousWork'),
          nextWork: tWorks('nextWork'),
        }}
      />
    </>
  );
}
