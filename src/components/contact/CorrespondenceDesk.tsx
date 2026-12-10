'use client';

import { useState } from 'react';
import type { AppLocale } from '@/i18n/routing';
import { CheckTickIcon, CopyFrameIcon } from '@/components/ui/Icons';
import { InquiryBuilder } from './InquiryBuilder';

type CorrespondenceDeskProps = {
  locale: AppLocale;
  copy: {
    kicker: string;
    title: string;
    description: string;
    demoBanner: string;
    directDeskTitle: string;
    demoEmail: string;
    demoPhone: string;
    copyEmail: string;
    copiedConfirm: string;
    copyFailed: string;
    londonDesk: string;
    londonAddress: string;
    ammanDesk: string;
    ammanAddress: string;
    hoursNote: string;
    academicLinksTitle: string;
    recordRibas: string;
    recordJordan: string;
    recordSymposium: string;
    builder: {
      builderTitle: string;
      builderIntro: string;
      fieldName: string;
      fieldNamePlaceholder: string;
      fieldInstitution: string;
      fieldInstitutionPlaceholder: string;
      fieldKind: string;
      kindCommission: string;
      kindStrategy: string;
      kindLecture: string;
      fieldCity: string;
      cityAmman: string;
      cityLondon: string;
      cityEither: string;
      fieldMessage: string;
      fieldMessagePlaceholder: string;
      validationError: string;
      prepareDraft: string;
      clearDraft: string;
      readyNotice: string;
      openWhatsapp: string;
      openMailto: string;
    };
  };
};

export function CorrespondenceDesk({ locale, copy }: CorrespondenceDeskProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(copy.demoEmail);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <section className="mx-auto max-w-[1380px] px-4 py-10 sm:px-8 md:py-16">
      <header className="border-b border-rule-strong pb-8">
        <p className="editorial-kicker">{copy.kicker}</p>
        <h1 className="font-display mt-3 max-w-4xl text-4xl font-medium tracking-tight text-ink sm:text-6xl">
          {copy.title}
        </h1>
        <p className="prose-reading mt-4 max-w-2xl text-stone">{copy.description}</p>

        <p
          role="note"
          className="mt-6 border border-rule-strong bg-paper-muted/60 px-4 py-3 text-sm text-ink"
        >
          {copy.demoBanner}
        </p>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="space-y-8 lg:col-span-5">
          <div className="border-b border-rule pb-8">
            <p className="editorial-kicker">{copy.directDeskTitle}</p>
            <p className="font-archival-mono mt-3 text-lg text-ink">
              <bdi dir="ltr">{copy.demoEmail}</bdi>
            </p>
            <p className="font-archival-mono mt-1 text-base text-stone">
              <bdi dir="ltr">{copy.demoPhone}</bdi>
            </p>

            <div className="mt-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[48px] items-center gap-2.5 border border-ink px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {copyStatus === 'copied' ? <CheckTickIcon /> : <CopyFrameIcon />}
                <span>{copy.copyEmail}</span>
              </button>

              <p aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs text-accent">
                {copyStatus === 'copied' && copy.copiedConfirm}
                {copyStatus === 'error' && copy.copyFailed}
              </p>
            </div>
          </div>

          <div className="grid gap-6 border-b border-rule pb-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <p className="editorial-kicker">{copy.londonDesk}</p>
              <p className="mt-1.5 text-base text-ink">{copy.londonAddress}</p>
              <p className="font-archival-mono mt-1 text-xs text-stone">
                <bdi dir="ltr">51.5229° N, 0.1041° W</bdi>
              </p>
            </div>

            <div>
              <p className="editorial-kicker">{copy.ammanDesk}</p>
              <p className="mt-1.5 text-base text-ink">{copy.ammanAddress}</p>
              <p className="font-archival-mono mt-1 text-xs text-stone">
                <bdi dir="ltr">31.9547° N, 35.9242° E</bdi>
              </p>
            </div>

            <p className="text-sm text-stone">{copy.hoursNote}</p>
          </div>

          <div>
            <p className="editorial-kicker">{copy.academicLinksTitle}</p>
            <ul className="mt-3 divide-y divide-rule border-y border-rule text-sm text-stone">
              <li className="py-3">{copy.recordRibas}</li>
              <li className="py-3">{copy.recordJordan}</li>
              <li className="py-3">{copy.recordSymposium}</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <InquiryBuilder locale={locale} demoEmail={copy.demoEmail} copy={copy.builder} />
        </div>
      </div>
    </section>
  );
}
