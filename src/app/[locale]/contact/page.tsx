import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CorrespondenceDesk } from '@/components/contact/CorrespondenceDesk';
import { isAppLocale, routing } from '@/i18n/routing';
import { buildLocaleAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'pages.contact' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: buildLocaleAlternates(resolvedLocale, 'contact'),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;
  setRequestLocale(resolvedLocale);

  const tContact = await getTranslations({ locale: resolvedLocale, namespace: 'contact' });
  const tFooter = await getTranslations({ locale: resolvedLocale, namespace: 'footer' });

  return (
    <CorrespondenceDesk
      locale={resolvedLocale}
      copy={{
        kicker: tContact('kicker'),
        title: tContact('title'),
        description: tContact('description'),
        demoBanner: tContact('demoBanner'),
        directDeskTitle: tContact('directDeskTitle'),
        demoEmail: tFooter('demoEmail'),
        demoPhone: tFooter('demoPhone'),
        copyEmail: tContact('copyEmail'),
        copiedConfirm: tContact('copiedConfirm'),
        copyFailed: tContact('copyFailed'),
        londonDesk: tContact('londonDesk'),
        londonAddress: tFooter('londonAddress'),
        ammanDesk: tContact('ammanDesk'),
        ammanAddress: tFooter('ammanAddress'),
        hoursNote: tContact('hoursNote'),
        academicLinksTitle: tContact('academicLinksTitle'),
        recordRibas: tContact('recordRibas'),
        recordJordan: tContact('recordJordan'),
        recordSymposium: tContact('recordSymposium'),
        builder: {
          builderTitle: tContact('builderTitle'),
          builderIntro: tContact('builderIntro'),
          fieldName: tContact('fieldName'),
          fieldNamePlaceholder: tContact('fieldNamePlaceholder'),
          fieldInstitution: tContact('fieldInstitution'),
          fieldInstitutionPlaceholder: tContact('fieldInstitutionPlaceholder'),
          fieldKind: tContact('fieldKind'),
          kindCommission: tContact('kindCommission'),
          kindStrategy: tContact('kindStrategy'),
          kindLecture: tContact('kindLecture'),
          fieldCity: tContact('fieldCity'),
          cityAmman: tContact('cityAmman'),
          cityLondon: tContact('cityLondon'),
          cityEither: tContact('cityEither'),
          fieldMessage: tContact('fieldMessage'),
          fieldMessagePlaceholder: tContact('fieldMessagePlaceholder'),
          validationError: tContact('validationError'),
          prepareDraft: tContact('prepareDraft'),
          clearDraft: tContact('clearDraft'),
          readyNotice: tContact('readyNotice'),
          openWhatsapp: tContact('openWhatsapp'),
          openMailto: tContact('openMailto'),
        },
      }}
    />
  );
}
