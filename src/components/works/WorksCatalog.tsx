'use client';

import { startTransition, useState, ViewTransition } from 'react';
import type { DisciplineKey, WorkMonograph } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { TransitionLink } from '@/components/layout/TransitionLink';
import { DirectionalArrow, RegistrationCorner } from '@/components/ui/Icons';

type FilterOption = DisciplineKey | 'all';

type WorksCatalogProps = {
  locale: AppLocale;
  works: WorkMonograph[];
  copy: {
    kicker: string;
    title: string;
    description: string;
    filterAll: string;
    filterArchitecture: string;
    filterExhibition: string;
    filterStrategy: string;
    countTemplate: string;
    emptyState: string;
    resetFilter: string;
    openMonograph: string;
  };
};

export function WorksCatalog({ locale, works, copy }: WorksCatalogProps) {
  const [filter, setFilter] = useState<FilterOption>('all');

  const filterButtons: { key: FilterOption; label: string }[] = [
    { key: 'all', label: copy.filterAll },
    { key: 'architecture', label: copy.filterArchitecture },
    { key: 'exhibition', label: copy.filterExhibition },
    { key: 'strategy', label: copy.filterStrategy },
  ];

  const disciplineLabelMap: Record<DisciplineKey, string> = {
    architecture: copy.filterArchitecture,
    exhibition: copy.filterExhibition,
    strategy: copy.filterStrategy,
  };

  const filtered = filter === 'all' ? works : works.filter((item) => item.discipline === filter);
  const countLabel = copy.countTemplate.replace('{count}', String(filtered.length));

  const onFilterSelect = (next: FilterOption) => {
    if (next === filter) return;
    startTransition(() => {
      setFilter(next);
    });
  };

  return (
    <section className="mx-auto max-w-[1380px] px-4 py-10 sm:px-8 md:py-16">
      <div className="border-b border-rule-strong pb-8">
        <p className="editorial-kicker">{copy.kicker}</p>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-6xl">
              {copy.title}
            </h1>
            <p className="prose-reading mt-4 max-w-2xl text-stone">{copy.description}</p>
          </div>
          <p className="font-archival-mono text-xs text-stone">{countLabel}</p>
        </div>

        <div
          role="group"
          aria-label={copy.kicker}
          className="mt-8 flex flex-wrap items-center gap-2 border-t border-rule pt-6"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterSelect(btn.key)}
                className={cn(
                  'inline-flex min-h-[44px] items-center border px-4 py-2 text-sm font-medium transition-colors duration-200',
                  active
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/30 bg-transparent text-ink hover:border-accent hover:text-accent',
                )}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 border border-rule p-8 text-center">
          <p className="prose-reading text-stone">{copy.emptyState}</p>
          <button
            type="button"
            onClick={() => onFilterSelect('all')}
            className="mt-5 inline-flex min-h-[44px] items-center border border-ink px-5 text-sm font-medium text-ink hover:border-accent hover:text-accent"
          >
            {copy.resetFilter}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-rule-strong border-b border-rule-strong">
          {filtered.map((work, index) => {
            const content = work[locale];
            const invertColumns = index % 2 === 1;

            return (
              <ViewTransition key={work.id}>
                <article className="grid gap-8 py-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-14">
                  <div className={cn('lg:col-span-6', invertColumns && 'lg:order-2')}>
                    <TransitionLink
                      locale={locale}
                      href={`/works/${work.slug}`}
                      prefetch={true}
                      transitionTypes={['nav-forward']}
                      className="group relative block border border-rule-strong bg-paper-muted/35 p-2.5 sm:p-3"
                    >
                      <RegistrationCorner className="absolute -top-2 -start-2 text-accent" />
                      <div className="overflow-hidden bg-paper-muted">
                        <ViewTransition name={`work-plate-${work.slug}`} share="morph">
                          <img
                            src={work.coverPlate.src}
                            width={work.coverPlate.width}
                            height={work.coverPlate.height}
                            alt={work.coverPlate.alt[locale]}
                            loading={index === 0 ? 'eager' : 'lazy'}
                            fetchPriority={index === 0 ? 'high' : undefined}
                            className="monograph-plate block aspect-[16/11] w-full object-cover"
                          />
                        </ViewTransition>
                      </div>
                    </TransitionLink>
                  </div>

                  <div className={cn('lg:col-span-6', invertColumns && 'lg:order-1')}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone">
                      <span className="font-archival-mono font-medium text-accent">
                        {work.indexCode}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{disciplineLabelMap[work.discipline]}</span>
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
                      className="mt-3 block text-ink transition-colors hover:text-accent"
                    >
                      <h2 className="font-display text-3xl font-medium sm:text-5xl">
                        {content.title}
                      </h2>
                    </TransitionLink>

                    <p className="mt-2 text-base font-medium text-stone">{content.subtitle}</p>
                    <p className="prose-reading mt-4 text-ink/90">{content.summary}</p>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-rule py-4 text-xs">
                      <div>
                        <dt className="editorial-kicker">{content.typology}</dt>
                        <dd className="mt-1 text-sm text-ink">{content.institution}</dd>
                      </div>
                      <div>
                        <dt className="editorial-kicker">
                          <bdi dir="ltr">{work.areaSqm}</bdi>
                        </dt>
                        <dd className="font-archival-mono mt-1 text-sm text-stone">
                          <bdi dir="ltr">{work.coordinates}</bdi>
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6">
                      <TransitionLink
                        locale={locale}
                        href={`/works/${work.slug}`}
                        prefetch={true}
                        transitionTypes={['nav-forward']}
                        className="inline-flex min-h-[48px] items-center gap-3 border border-ink px-6 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>{copy.openMonograph}</span>
                        <DirectionalArrow />
                      </TransitionLink>
                    </div>
                  </div>
                </article>
              </ViewTransition>
            );
          })}
        </div>
      )}
    </section>
  );
}
