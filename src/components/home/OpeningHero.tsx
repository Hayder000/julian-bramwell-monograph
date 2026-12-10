import type { MonographPlate } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';
import { TransitionLink } from '@/components/layout/TransitionLink';
import { DirectionalArrow, RegistrationCorner } from '@/components/ui/Icons';

type OpeningHeroProps = {
  locale: AppLocale;
  plate: MonographPlate;
  copy: {
    roleLine: string;
    headline: string;
    subline: string;
    heroPlateLabel: string;
    primaryAction: string;
    secondaryAction: string;
  };
};

export function OpeningHero({ locale, plate, copy }: OpeningHeroProps) {
  return (
    <section className="border-b border-rule-strong">
      <div className="mx-auto grid max-w-[1380px] gap-10 px-4 py-10 sm:px-8 md:py-14 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-stone sm:text-base">{copy.roleLine}</p>

          <h1 className="font-display mt-5 text-[clamp(2.35rem,4.9vw,4.75rem)] font-medium leading-[1.06] tracking-tight text-ink">
            {copy.headline}
          </h1>

          <p className="prose-reading mt-6 max-w-2xl text-stone">{copy.subline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <TransitionLink
              locale={locale}
              href="/works"
              transitionTypes={['nav-forward']}
              className="inline-flex min-h-[48px] items-center gap-3 border border-ink bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-200 hover:border-accent hover:bg-accent"
            >
              <span>{copy.primaryAction}</span>
              <DirectionalArrow />
            </TransitionLink>

            <TransitionLink
              locale={locale}
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-3 border border-ink/35 px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <span>{copy.secondaryAction}</span>
            </TransitionLink>
          </div>
        </div>

        <figure className="lg:col-span-5">
          <div className="relative border border-rule-strong bg-paper-muted/40 p-2.5 sm:p-3">
            <RegistrationCorner className="absolute -top-2 -start-2 text-accent" />
            <RegistrationCorner className="absolute -bottom-2 -end-2 text-accent" />
            <div className="overflow-hidden bg-paper-muted">
              <img
                src={plate.src}
                width={plate.width}
                height={plate.height}
                alt={plate.alt[locale]}
                fetchPriority="high"
                className="monograph-plate block aspect-[8/7] w-full object-cover"
              />
            </div>
          </div>
          <figcaption className="mt-3 flex flex-col gap-1 border-t border-rule pt-2.5 text-xs text-stone sm:flex-row sm:items-baseline sm:justify-between">
            <span className="editorial-kicker text-ink">{copy.heroPlateLabel}</span>
            <span>{plate.caption[locale]}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
