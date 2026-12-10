'use client';

import { startTransition, useEffect, useState, ViewTransition } from 'react';
import type { WorkMonograph } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { TransitionLink } from '@/components/layout/TransitionLink';
import { DiagonalIndexMark, DirectionalArrow } from '@/components/ui/Icons';

type SelectedWorksIndexProps = {
  locale: AppLocale;
  works: WorkMonograph[];
  copy: {
    kicker: string;
    heading: string;
    hint: string;
    openMonograph: string;
    disciplineLabels: Record<WorkMonograph['discipline'], string>;
  };
};

export function SelectedWorksIndex({ locale, works, copy }: SelectedWorksIndexProps) {
  const [activeSlug, setActiveSlug] = useState<string>(works[0]?.slug ?? '');
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const activeWork = works.find((item) => item.slug === activeSlug) ?? works[0];
  if (!activeWork) return null;

  const selectWork = (slug: string) => {
    if (slug === activeSlug) return;
    startTransition(() => {
      setActiveSlug(slug);
    });
  };

  return (
    <section className="border-b border-rule-strong">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-3 border-b border-rule pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="editorial-kicker">{copy.kicker}</p>
            <h2 className="font-display mt-2 text-3xl font-medium text-ink sm:text-4xl">
              {copy.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm text-stone">{copy.hint}</p>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="divide-y divide-rule border-b border-rule lg:col-span-7">
            {works.map((work) => {
              const content = work[locale];
              const isSelected = work.slug === activeWork.slug;

              return (
                <article
                  key={work.id}
                  onMouseEnter={() => {
                    if (isDesktop) selectWork(work.slug);
                  }}
                  className={cn(
                    'group transition-colors duration-200',
                    isSelected ? 'bg-paper-muted/45' : 'bg-transparent',
                  )}
                >
                  <div className="flex flex-col gap-2 px-3 py-4 sm:px-4 sm:py-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone">
                          <span
                            className={cn(
                              'font-archival-mono font-medium',
                              isSelected ? 'text-accent' : 'text-stone',
                            )}
                          >
                            {work.indexCode}
                          </span>
                          <span aria-hidden="true">/</span>
                          <span>{copy.disciplineLabels[work.discipline]}</span>
                          <span aria-hidden="true">/</span>
                          <span>{content.location}</span>
                          <span aria-hidden="true">/</span>
                          <span className="font-archival-mono">{work.year}</span>
                        </div>

                        <TransitionLink
                          locale={locale}
                          href={`/works/${work.slug}`}
                          prefetch={true}
                          transitionTypes={['nav-forward']}
                          onFocus={() => selectWork(work.slug)}
                          className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-start text-ink transition-colors hover:text-accent"
                        >
                          <h3 className="font-display text-2xl font-medium sm:text-3xl">
                            {content.title}
                          </h3>
                          <DiagonalIndexMark className="text-accent opacity-80 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                        </TransitionLink>
                        <p className="text-sm text-stone">{content.subtitle}</p>
                      </div>

                      {!isDesktop && (
                        <button
                          type="button"
                          onClick={() => selectWork(work.slug)}
                          aria-expanded={isSelected}
                          aria-controls={`mobile-plate-${work.slug}`}
                          aria-label={`${work.indexCode} ${content.title}`}
                          className={cn(
                            'inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border px-3 text-xs font-medium transition-colors',
                            isSelected
                              ? 'border-accent bg-accent text-paper'
                              : 'border-ink/30 text-ink hover:border-accent hover:text-accent',
                          )}
                        >
                          <span className="font-archival-mono">{isSelected ? '−' : '+'}</span>
                        </button>
                      )}
                    </div>

                    {!isDesktop && isSelected && (
                      <div
                        id={`mobile-plate-${work.slug}`}
                        className="mt-3 border-t border-rule pt-4"
                      >
                        <TransitionLink
                          locale={locale}
                          href={`/works/${work.slug}`}
                          prefetch={true}
                          transitionTypes={['nav-forward']}
                          className="block border border-rule-strong bg-paper p-2"
                        >
                          <ViewTransition name={`work-plate-${work.slug}`} share="morph">
                            <img
                              src={work.coverPlate.src}
                              width={work.coverPlate.width}
                              height={work.coverPlate.height}
                              alt={work.coverPlate.alt[locale]}
                              className="monograph-plate block aspect-[16/10] w-full object-cover"
                            />
                          </ViewTransition>
                        </TransitionLink>
                        <p className="mt-3 text-sm leading-relaxed text-stone">{content.summary}</p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <span className="font-archival-mono text-xs text-stone">
                            <bdi dir="ltr">{work.coordinates}</bdi>
                          </span>
                          <TransitionLink
                            locale={locale}
                            href={`/works/${work.slug}`}
                            prefetch={true}
                            transitionTypes={['nav-forward']}
                            className="inline-flex min-h-[44px] items-center gap-2 border border-ink px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                          >
                            <span>{copy.openMonograph}</span>
                            <DirectionalArrow />
                          </TransitionLink>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {isDesktop && (
            <aside className="sticky top-32 lg:col-span-5">
              <div className="border border-rule-strong bg-paper-muted/35 p-3">
                <div className="mb-3 flex items-center justify-between border-b border-rule pb-2 text-xs text-stone">
                  <span className="font-archival-mono font-medium text-accent">
                    PLATE {activeWork.indexCode}
                  </span>
                  <span className="font-archival-mono">
                    <bdi dir="ltr">{activeWork.coordinates}</bdi>
                  </span>
                </div>

                <TransitionLink
                  locale={locale}
                  href={`/works/${activeWork.slug}`}
                  prefetch={true}
                  transitionTypes={['nav-forward']}
                  className="block overflow-hidden bg-paper-muted"
                >
                  <ViewTransition name={`work-plate-${activeWork.slug}`} share="morph">
                    <img
                      src={activeWork.coverPlate.src}
                      width={activeWork.coverPlate.width}
                      height={activeWork.coverPlate.height}
                      alt={activeWork.coverPlate.alt[locale]}
                      className="monograph-plate block aspect-[4/3] w-full object-cover"
                    />
                  </ViewTransition>
                </TransitionLink>

                <div className="mt-4 border-t border-rule pt-4">
                  <h3 className="font-display text-2xl font-medium text-ink">
                    {activeWork[locale].title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {activeWork[locale].summary}
                  </p>
                  <p className="mt-3 text-xs text-stone-soft">{activeWork[locale].materials}</p>

                  <div className="mt-5 flex items-center justify-between border-t border-rule pt-4">
                    <span className="font-archival-mono text-xs text-stone">
                      {activeWork.areaSqm} · {activeWork.year}
                    </span>
                    <TransitionLink
                      locale={locale}
                      href={`/works/${activeWork.slug}`}
                      prefetch={true}
                      transitionTypes={['nav-forward']}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-ink px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{copy.openMonograph}</span>
                      <DirectionalArrow />
                    </TransitionLink>
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
