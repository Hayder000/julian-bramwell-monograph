import type { AppLocale } from '@/i18n/routing';
import { TransitionLink } from './TransitionLink';

type FooterProps = {
  locale: AppLocale;
  labels: {
    siteName: string;
    practiceHeading: string;
    practiceSummary: string;
    londonLabel: string;
    londonAddress: string;
    ammanLabel: string;
    ammanAddress: string;
    indexHeading: string;
    correspondenceHeading: string;
    demoEmail: string;
    demoPhone: string;
    demoNotice: string;
    attribution: string;
    colophon: string;
    home: string;
    works: string;
    journey: string;
    writing: string;
    contact: string;
  };
};

export function Footer({ locale, labels }: FooterProps) {
  const routes = [
    { href: '/', label: labels.home },
    { href: '/works', label: labels.works },
    { href: '/journey', label: labels.journey },
    { href: '/writing', label: labels.writing },
    { href: '/contact', label: labels.contact },
  ];

  return (
    <footer className="mt-8 border-t-4 border-accent bg-ink text-paper pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="editorial-kicker text-[#C8C2B4]">{labels.practiceHeading}</p>
            <h2 className="font-display mt-2 flex items-center gap-3 text-3xl font-medium text-paper">
              <span aria-hidden="true" className="inline-block size-2.5 shrink-0 bg-accent" />
              <span>{labels.siteName}</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D2CCC0]">
              {labels.practiceSummary}
            </p>
            <div className="mt-6 grid gap-4 border-t border-paper/15 pt-5 sm:grid-cols-2">
              <div>
                <p className="editorial-kicker text-[#C8C2B4]">{labels.londonLabel}</p>
                <p className="mt-1 text-sm text-paper">{labels.londonAddress}</p>
              </div>
              <div>
                <p className="editorial-kicker text-[#C8C2B4]">{labels.ammanLabel}</p>
                <p className="mt-1 text-sm text-paper">{labels.ammanAddress}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="editorial-kicker text-[#C8C2B4]">{labels.indexHeading}</p>
            <ul className="mt-3 divide-y divide-paper/15 border-y border-paper/15">
              {routes.map((route) => (
                <li key={route.href}>
                  <TransitionLink
                    locale={locale}
                    href={route.href}
                    className="flex min-h-[44px] items-center justify-between py-2 text-sm text-paper transition-colors hover:text-[#96AEFF]"
                  >
                    <span>{route.label}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="editorial-kicker text-[#C8C2B4]">{labels.correspondenceHeading}</p>
            <div className="mt-3 space-y-2 text-sm">
              <p>
                <bdi dir="ltr" className="font-archival-mono text-paper">
                  {labels.demoEmail}
                </bdi>
              </p>
              <p>
                <bdi dir="ltr" className="font-archival-mono text-paper">
                  {labels.demoPhone}
                </bdi>
              </p>
              <p className="border border-paper/20 bg-paper/10 px-3 py-2 text-xs text-[#E4DFD3]">
                {labels.demoNotice}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/15 pt-6 text-xs text-[#C8C2B4] sm:flex-row sm:items-center sm:justify-between">
          <p>{labels.colophon}</p>
          <p className="font-medium text-paper">{labels.attribution}</p>
        </div>
      </div>
    </footer>
  );
}
