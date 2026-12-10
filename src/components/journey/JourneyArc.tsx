'use client';

import { useEffect, useState } from 'react';
import type { JourneyChapter, JourneyEntryType } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/cn';

type JourneyArcProps = {
  locale: AppLocale;
  chapters: JourneyChapter[];
  copy: {
    kicker: string;
    title: string;
    description: string;
    jumpLabel: string;
    typeLabels: Record<JourneyEntryType, string>;
  };
};

export function JourneyArc({ locale, chapters, copy }: JourneyArcProps) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? '');

  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0 && visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  return (
    <section className="mx-auto max-w-[1380px] px-4 py-10 sm:px-8 md:py-16">
      <header className="border-b border-rule-strong pb-8">
        <p className="editorial-kicker">{copy.kicker}</p>
        <h1 className="font-display mt-3 max-w-4xl text-4xl font-medium tracking-tight text-ink sm:text-6xl">
          {copy.title}
        </h1>
        <p className="prose-reading mt-4 max-w-2xl text-stone">{copy.description}</p>
      </header>

      {/* Mobile horizontal scroll-snap chapter rail */}
      <nav
        aria-label={copy.jumpLabel}
        className="sticky top-[6.2rem] z-30 -mx-4 mt-4 border-b border-rule-strong bg-paper/95 px-4 py-2 backdrop-blur-xs sm:-mx-8 sm:px-8 lg:hidden"
      >
        <div className="flex snap-x gap-2 overflow-x-auto pb-1">
          {chapters.map((chapter) => {
            const active = activeId === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={() => setActiveId(chapter.id)}
                className={cn(
                  'inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 border px-3.5 text-sm font-medium whitespace-nowrap transition-colors',
                  active
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/25 bg-paper text-ink hover:border-accent hover:text-accent',
                )}
              >
                <span className="font-archival-mono text-xs opacity-75">{chapter.indexCode}</span>
                <span>{chapter[locale].city}</span>
              </a>
            );
          })}
        </div>
      </nav>

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Desktop sticky chapter anchor rail */}
        <aside className="hidden lg:sticky lg:top-32 lg:col-span-4 lg:block">
          <p className="editorial-kicker mb-4">{copy.jumpLabel}</p>
          <nav aria-label={copy.jumpLabel}>
            <ul className="divide-y divide-rule border-y border-rule-strong">
              {chapters.map((chapter) => {
                const active = activeId === chapter.id;
                const localized = chapter[locale];
                return (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      onClick={() => setActiveId(chapter.id)}
                      className={cn(
                        'flex min-h-[56px] items-center justify-between gap-3 px-3 py-3 transition-colors',
                        active ? 'bg-paper-muted/70 text-accent' : 'text-ink hover:text-accent',
                      )}
                    >
                      <div>
                        <p className="font-display text-2xl font-medium">
                          {chapter.indexCode}. {localized.city}
                        </p>
                        <p className="font-archival-mono mt-0.5 text-xs text-stone">
                          <bdi dir="ltr">{chapter.period}</bdi>
                        </p>
                      </div>
                      <span className="font-archival-mono text-xs text-stone">
                        <bdi dir="ltr">{chapter.coordinates}</bdi>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <div className="divide-y divide-rule-strong border-b border-rule-strong lg:col-span-8">
          {chapters.map((chapter) => {
            const localized = chapter[locale];
            return (
              <section
                key={chapter.id}
                id={chapter.id}
                className="scroll-mt-36 py-10 first:pt-0 lg:py-14"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-archival-mono text-sm font-medium text-accent">
                      {chapter.indexCode}
                    </span>
                    <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
                      {localized.city}
                    </h2>
                  </div>
                  <div className="font-archival-mono text-xs text-stone">
                    <bdi dir="ltr">{chapter.period}</bdi> ·{' '}
                    <bdi dir="ltr">{chapter.coordinates}</bdi>
                  </div>
                </div>

                <h3 className="font-display mt-5 text-2xl font-medium text-ink">
                  {localized.eraTitle}
                </h3>
                <p className="prose-reading mt-3 text-stone">{localized.summary}</p>

                <ul className="mt-8 divide-y divide-rule border-t border-rule">
                  {chapter.entries.map((item) => {
                    const text = item[locale];
                    return (
                      <li
                        key={`${chapter.id}-${item.year}-${text.title}`}
                        className="reveal-line grid gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                      >
                        <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:flex-col sm:items-start sm:justify-start">
                          <span className="font-archival-mono text-sm font-medium text-ink">
                            {item.year}
                          </span>
                          <span className="inline-block border border-rule px-2 py-0.5 text-xs text-stone">
                            {copy.typeLabels[item.type]}
                          </span>
                        </div>
                        <div className="sm:col-span-9">
                          <h4 className="font-display text-xl font-medium text-ink sm:text-2xl">
                            {text.title}
                          </h4>
                          <p className="mt-1 text-sm font-medium text-stone">{text.institution}</p>
                          <p className="mt-2 text-sm leading-relaxed text-ink/85">{text.note}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
