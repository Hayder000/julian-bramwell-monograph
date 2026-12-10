import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { WritingIndex } from '@/components/writing/WritingIndex';
import { getAllWritingEntries } from '@/data/repository';
import { isAppLocale, routing } from '@/i18n/routing';
import { buildLocaleAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'pages.writing' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: buildLocaleAlternates(resolvedLocale, 'writing'),
  };
}

export default async function WritingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);

  const t = await getTranslations({ locale: resolvedLocale, namespace: 'writing' });
  const entries = getAllWritingEntries();

  return (
    <WritingIndex
      locale={resolvedLocale}
      entries={entries}
      copy={{
        kicker: t('kicker'),
        title: t('title'),
        description: t('description'),
        kindEssay: t('kindEssay'),
        kindLecture: t('kindLecture'),
        minutesTemplate: t('minutesRead'),
        readText: t('readText'),
      }}
    />
  );
}
