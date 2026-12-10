import { ViewTransition } from 'react';
import type { WorkMonograph } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';
import { TransitionLink } from '@/components/layout/TransitionLink';
import { DirectionalArrow, RegistrationCorner } from '@/components/ui/Icons';
import { ArchitecturalDiagramSvg } from './ArchitecturalDiagramSvg';

type MonographDetailProps = {
  locale: AppLocale;
  work: WorkMonograph;
  previous: WorkMonograph | null;
  next: WorkMonograph | null;
  copy: {
    backToIndex: string;
    specLocation: string;
    specYear: string;
    specInstitution: string;
    specRole: string;
    specArea: string;
    specCoordinates: string;
    specMaterials: string;
    chapterContext: string;
    chapterDirection: string;
    chapterMaterial: string;
    chapterImpact: string;
    platePrefix: string;
    photoCredit: string;
    previousWork: string;
    nextWork: string;
    endOfCatalog: string;
  };
};

export function MonographDetail({ locale, work, previous, next, copy }: MonographDetailProps) {
  const content = work[locale];
  const plateOne = work.sequencePlates[0];
  const plateTwo = work.sequencePlates[1];

  return (
    <ViewTransition
      key={work.slug}
      enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'fade-in' }}
      exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'fade-out' }}
      default="none"
    >
      <article className="mx-auto max-w-[1380px] px-4 py-8 sm:px-8 md:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
          <TransitionLink
            locale={locale}
            href="/works"
            prefetch={true}
            transitionTypes={['nav-back']}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            <DirectionalArrow className="rotate-180" />
            <span>{copy.backToIndex}</span>
          </TransitionLink>

          <span className="font-archival-mono text-xs text-stone">
            MONOGRAPH {work.indexCode} · <bdi dir="ltr">{work.coordinates}</bdi>
          </span>
        </div>

        <header className="mt-8 border-b border-rule-strong pb-10">
          <p className="editorial-kicker">
            {content.typology} · {content.location} · {work.year}
          </p>
          <h1 className="font-display mt-3 max-w-5xl text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-6xl">
            {content.title}
          </h1>
          <p className="prose-reading mt-4 max-w-3xl text-stone">{content.subtitle}</p>
        </header>

        <figure className="mt-8">
          <div className="relative border border-rule-strong bg-paper-muted/35 p-2.5 sm:p-4">
            <RegistrationCorner className="absolute -top-2 -start-2 text-accent" />
            <RegistrationCorner className="absolute -bottom-2 -end-2 text-accent" />
            <div className="overflow-hidden bg-paper-muted">
              <ViewTransition name={`work-plate-${work.slug}`} share="morph">
                <img
                  src={work.coverPlate.src}
                  width={work.coverPlate.width}
                  height={work.coverPlate.height}
                  alt={work.coverPlate.alt[locale]}
                  fetchPriority="high"
                  className="monograph-plate block max-h-[72svh] w-full object-cover"
                />
              </ViewTransition>
            </div>
          </div>
          <figcaption className="mt-3 flex flex-col gap-1 border-b border-rule pb-4 text-xs text-stone sm:flex-row sm:items-baseline sm:justify-between">
            <span>
              <strong className="font-archival-mono font-medium text-ink">
                {copy.platePrefix} {work.indexCode}.A
              </strong>{' '}
              · {work.coverPlate.caption[locale]}
            </span>
            <span>
              {copy.photoCredit}: {work.coverPlate.photographer} ({work.coverPlate.license})
            </span>
          </figcaption>
        </figure>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          <aside className="space-y-8 lg:sticky lg:top-28 lg:col-span-4">
            <dl className="divide-y divide-rule border-y border-rule-strong text-sm">
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="editorial-kicker">{copy.specLocation}</dt>
                <dd className="col-span-2 text-ink">{content.location}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="editorial-kicker">{copy.specYear}</dt>
                <dd className="font-archival-mono col-span-2 text-ink">{work.year}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="editorial-kicker">{copy.specInstitution}</dt>
                <dd className="col-span-2 text-ink">{content.institution}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="editorial-kicker">{copy.specRole}</dt>
                <dd className="col-span-2 text-ink">{content.role}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="editorial-kicker">{copy.specArea}</dt>
                <dd className="font-archival-mono col-span-2 text-ink">
                  <bdi dir="ltr">{work.areaSqm}</bdi>
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="editorial-kicker">{copy.specCoordinates}</dt>
                <dd className="font-archival-mono col-span-2 text-ink">
                  <bdi dir="ltr">{work.coordinates}</bdi>
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3">
                <dt className="editorial-kicker">{copy.specMaterials}</dt>
                <dd className="col-span-2 text-stone">{content.materials}</dd>
              </div>
            </dl>

            <figure className="border border-rule bg-paper-muted/30 p-4">
              <ArchitecturalDiagramSvg diagramId={work.diagramId} title={content.diagramLabel} />
              <figcaption className="mt-3">
                <p className="editorial-kicker text-ink">{content.diagramLabel}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-stone">{content.diagramNote}</p>
              </figcaption>
            </figure>
          </aside>

          <div className="space-y-12 lg:col-span-8">
            <section className="reveal-line border-b border-rule pb-8">
              <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                {copy.chapterContext}
              </h2>
              <p className="prose-reading mt-4 text-ink/90">{content.contextConstraint}</p>
            </section>

            <section className="reveal-line border-b border-rule pb-8">
              <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                {copy.chapterDirection}
              </h2>
              <p className="prose-reading mt-4 text-ink/90">{content.spatialDirection}</p>
            </section>

            {plateOne && (
              <figure className="reveal-plate">
                <div className="border border-rule-strong bg-paper-muted/30 p-2.5">
                  <img
                    src={plateOne.src}
                    width={plateOne.width}
                    height={plateOne.height}
                    alt={plateOne.alt[locale]}
                    loading="lazy"
                    className="monograph-plate block max-h-[620px] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 flex flex-col gap-1 text-xs text-stone sm:flex-row sm:justify-between">
                  <span>
                    <strong className="font-archival-mono text-ink">
                      {copy.platePrefix} {work.indexCode}.B
                    </strong>{' '}
                    · {plateOne.caption[locale]}
                  </span>
                  <span>
                    {copy.photoCredit}: {plateOne.photographer} ({plateOne.license})
                  </span>
                </figcaption>
              </figure>
            )}

            <section className="reveal-line border-b border-rule pb-8">
              <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                {copy.chapterMaterial}
              </h2>
              <p className="prose-reading mt-4 text-ink/90">{content.materialProcess}</p>
            </section>

            {plateTwo && (
              <figure className="reveal-plate lg:ms-12">
                <div className="border border-rule-strong bg-paper-muted/30 p-2.5">
                  <img
                    src={plateTwo.src}
                    width={plateTwo.width}
                    height={plateTwo.height}
                    alt={plateTwo.alt[locale]}
                    loading="lazy"
                    className="monograph-plate block max-h-[580px] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 flex flex-col gap-1 text-xs text-stone sm:flex-row sm:justify-between">
                  <span>
                    <strong className="font-archival-mono text-ink">
                      {copy.platePrefix} {work.indexCode}.C
                    </strong>{' '}
                    · {plateTwo.caption[locale]}
                  </span>
                  <span>
                    {copy.photoCredit}: {plateTwo.photographer} ({plateTwo.license})
                  </span>
                </figcaption>
              </figure>
            )}

            <section className="reveal-line border-b border-rule pb-8">
              <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                {copy.chapterImpact}
              </h2>
              <p className="prose-reading mt-4 text-ink/90">{content.impactOutcome}</p>
            </section>
          </div>
        </div>

        <nav
          aria-label="Monograph sequence"
          className="mt-16 grid gap-4 border-t border-rule-strong pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <TransitionLink
              locale={locale}
              href={`/works/${previous.slug}`}
              prefetch={true}
              transitionTypes={['nav-back']}
              className="group flex min-h-[72px] flex-col justify-between border border-rule p-4 transition-colors hover:border-accent"
            >
              <span className="editorial-kicker flex items-center gap-2">
                <DirectionalArrow className="rotate-180" />
                <span>{copy.previousWork}</span>
              </span>
              <span className="font-display mt-2 text-2xl font-medium text-ink group-hover:text-accent">
                {previous.indexCode} · {previous[locale].title}
              </span>
            </TransitionLink>
          ) : (
            <TransitionLink
              locale={locale}
              href="/works"
              prefetch={true}
              transitionTypes={['nav-back']}
              className="group flex min-h-[72px] flex-col justify-between border border-rule p-4 transition-colors hover:border-accent"
            >
              <span className="editorial-kicker flex items-center gap-2">
                <DirectionalArrow className="rotate-180" />
                <span>{copy.backToIndex}</span>
              </span>
              <span className="font-display mt-2 text-2xl font-medium text-ink group-hover:text-accent">
                {copy.endOfCatalog}
              </span>
            </TransitionLink>
          )}

          {next ? (
            <TransitionLink
              locale={locale}
              href={`/works/${next.slug}`}
              prefetch={true}
              transitionTypes={['nav-forward']}
              className="group flex min-h-[72px] flex-col items-end justify-between border border-rule p-4 text-end transition-colors hover:border-accent"
            >
              <span className="editorial-kicker flex items-center gap-2">
                <span>{copy.nextWork}</span>
                <DirectionalArrow />
              </span>
              <span className="font-display mt-2 text-2xl font-medium text-ink group-hover:text-accent">
                {next.indexCode} · {next[locale].title}
              </span>
            </TransitionLink>
          ) : (
            <TransitionLink
              locale={locale}
              href="/works"
              prefetch={true}
              transitionTypes={['nav-back']}
              className="group flex min-h-[72px] flex-col items-end justify-between border border-rule p-4 text-end transition-colors hover:border-accent"
            >
              <span className="editorial-kicker flex items-center gap-2">
                <span>{copy.backToIndex}</span>
                <DirectionalArrow />
              </span>
              <span className="font-display mt-2 text-2xl font-medium text-ink group-hover:text-accent">
                {copy.endOfCatalog}
              </span>
            </TransitionLink>
          )}
        </nav>
      </article>
    </ViewTransition>
  );
}
