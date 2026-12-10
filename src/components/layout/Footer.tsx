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
    { href: '/', label: labels.home, code: '00' },
    { href: '/works', label: labels.works, code: '01' },
    { href: '/journey', label: labels.journey, code: '02' },
    { href: '/writing', label: labels.writing, code: '03' },
    { href: '/contact', label: labels.contact, code: '04' },
  ];

  return (
    <footer className="mt-20 border-t border-rule-strong bg-paper pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="editorial-kicker">{labels.practiceHeading}</p>
            <h2 className="font-display mt-2 text-3xl font-medium text-ink">{labels.siteName}</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">
              {labels.practiceSummary}
            </p>
            <div className="mt-6 grid gap-4 border-t border-rule pt-5 sm:grid-cols-2">
              <div>
                <p className="editorial-kicker">{labels.londonLabel}</p>
                <p className="mt-1 text-sm text-ink">{labels.londonAddress}</p>
              </div>
              <div>
                <p className="editorial-kicker">{labels.ammanLabel}</p>
                <p className="mt-1 text-sm text-ink">{labels.ammanAddress}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="editorial-kicker">{labels.indexHeading}</p>
            <ul className="mt-3 divide-y divide-rule border-y border-rule">
              {routes.map((route) => (
                <li key={route.href}>
                  <TransitionLink
                    locale={locale}
                    href={route.href}
                    className="flex min-h-[44px] items-center justify-between py-2 text-sm text-ink transition-colors hover:text-accent"
                  >
                    <span>{route.label}</span>
                    <span className="font-archival-mono text-xs text-stone">{route.code}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="editorial-kicker">{labels.correspondenceHeading}</p>
            <div className="mt-3 space-y-2 text-sm">
              <p>
                <bdi dir="ltr" className="font-archival-mono text-ink">
                  {labels.demoEmail}
                </bdi>
              </p>
              <p>
                <bdi dir="ltr" className="font-archival-mono text-ink">
                  {labels.demoPhone}
                </bdi>
              </p>
              <p className="border border-rule bg-paper-muted/45 px-3 py-2 text-xs text-stone">
                {labels.demoNotice}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-rule pt-6 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>{labels.colophon}</p>
          <p className="font-medium text-ink">{labels.attribution}</p>
        </div>
      </div>
    </footer>
  );
}
