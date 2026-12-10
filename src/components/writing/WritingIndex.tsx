import type { WritingEntry } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';
import { formatArchivalDate } from '@/lib/format';
import { TransitionLink } from '@/components/layout/TransitionLink';
import { DirectionalArrow } from '@/components/ui/Icons';

type WritingIndexProps = {
  locale: AppLocale;
  entries: WritingEntry[];
  copy: {
    kicker: string;
    title: string;
    description: string;
    kindEssay: string;
    kindLecture: string;
    minutesTemplate: string;
    readText: string;
  };
};

export function WritingIndex({ locale, entries, copy }: WritingIndexProps) {
  return (
    <section className="mx-auto max-w-[1380px] px-4 py-10 sm:px-8 md:py-16">
      <header className="border-b border-rule-strong pb-8">
        <p className="editorial-kicker">{copy.kicker}</p>
        <h1 className="font-display mt-3 max-w-4xl text-4xl font-medium tracking-tight text-ink sm:text-6xl">
          {copy.title}
        </h1>
        <p className="prose-reading mt-4 max-w-2xl text-stone">{copy.description}</p>
      </header>

      <div className="divide-y divide-rule-strong border-b border-rule-strong">
        {entries.map((entry) => {
          const content = entry[locale];
          const kindLabel = entry.kind === 'essay' ? copy.kindEssay : copy.kindLecture;
          const readingLabel = copy.minutesTemplate.replace(
            '{minutes}',
            String(entry.readingMinutes),
          );

          return (
            <article
              key={entry.slug}
              className="reveal-line grid gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10"
            >
              <div className="space-y-2 lg:col-span-4">
                <div className="flex items-center gap-3 text-xs text-stone">
                  <span className="font-archival-mono font-medium text-accent">
                    {entry.indexCode}
                  </span>
                  <span className="border border-rule px-2 py-0.5">{kindLabel}</span>
                </div>
                <p className="font-archival-mono text-xs text-stone">
                  {formatArchivalDate(entry.dateISO, locale)} · {readingLabel}
                </p>
                <p className="text-sm text-stone">{content.venue}</p>
              </div>

              <div className="lg:col-span-8">
                <TransitionLink
                  locale={locale}
                  href={`/writing/${entry.slug}`}
                  prefetch={true}
                  transitionTypes={['nav-forward']}
                  className="block text-ink transition-colors hover:text-accent"
                >
                  <h2 className="font-display text-3xl font-medium sm:text-4xl">{content.title}</h2>
                </TransitionLink>
                <p className="prose-reading mt-3 text-stone">{content.deck}</p>

                <blockquote className="mt-5 border-s-2 border-accent ps-4 font-display text-xl italic text-ink/90">
                  “{content.pullQuote}”
                </blockquote>

                <div className="mt-6">
                  <TransitionLink
                    locale={locale}
                    href={`/writing/${entry.slug}`}
                    prefetch={true}
                    transitionTypes={['nav-forward']}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-ink px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>{copy.readText}</span>
                    <DirectionalArrow />
                  </TransitionLink>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
