import type { RecognitionEntry } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';

type RecognitionLedgerProps = {
  locale: AppLocale;
  entries: RecognitionEntry[];
  copy: {
    kicker: string;
    heading: string;
    yearCol: string;
    titleCol: string;
    placeCol: string;
    roleCol: string;
  };
};

export function RecognitionLedger({ locale, entries, copy }: RecognitionLedgerProps) {
  return (
    <section className="border-b border-rule-strong">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-8 lg:py-20">
        <div className="border-b border-rule pb-6">
          <p className="editorial-kicker">{copy.kicker}</p>
          <h2 className="font-display mt-2 text-3xl font-medium text-ink sm:text-4xl">
            {copy.heading}
          </h2>
        </div>

        <div className="mt-6">
          <div className="hidden grid-cols-12 gap-4 border-b border-rule-strong pb-3 md:grid">
            <span className="editorial-kicker col-span-2">{copy.yearCol}</span>
            <span className="editorial-kicker col-span-4">{copy.titleCol}</span>
            <span className="editorial-kicker col-span-3">{copy.placeCol}</span>
            <span className="editorial-kicker col-span-3">{copy.roleCol}</span>
          </div>

          <ul className="divide-y divide-rule border-b border-rule">
            {entries.map((entry) => {
              const item = entry[locale];
              return (
                <li
                  key={entry.id}
                  className="reveal-line grid gap-2 py-4 md:grid-cols-12 md:items-baseline md:gap-4 md:py-5"
                >
                  <span className="font-archival-mono text-sm font-medium text-accent md:col-span-2">
                    {entry.year}
                  </span>
                  <span className="font-display text-xl font-medium text-ink md:col-span-4">
                    {item.title}
                  </span>
                  <span className="text-sm text-stone md:col-span-3">
                    {item.institution} · {item.city}
                  </span>
                  <span className="text-sm text-ink/90 md:col-span-3">{item.role}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
