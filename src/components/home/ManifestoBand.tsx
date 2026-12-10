import type { MonographPlate } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';
import { TransitionLink } from '@/components/layout/TransitionLink';
import { DirectionalArrow } from '@/components/ui/Icons';

type ManifestoBandProps = {
  locale: AppLocale;
  plate: MonographPlate;
  copy: {
    kicker: string;
    heading: string;
    bodyPrimary: string;
    bodySecondary: string;
    plateLabel: string;
    linkLabel: string;
  };
};

export function ManifestoBand({ locale, plate, copy }: ManifestoBandProps) {
  return (
    <section className="border-y border-ink bg-accent text-paper">
      <div className="mx-auto grid max-w-[1380px] gap-10 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-24">
        <figure className="reveal-plate lg:col-span-5">
          <div className="border border-paper/40 bg-ink/25 p-2.5">
            <img
              src={plate.src}
              width={plate.width}
              height={plate.height}
              alt={plate.alt[locale]}
              loading="lazy"
              decoding="async"
              className="monograph-plate block aspect-[8/7] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 flex flex-col gap-1 border-t border-paper/25 pt-2.5 text-xs text-[#E4EBFF] sm:flex-row sm:justify-between">
            <span className="font-archival-mono font-medium text-paper">{copy.plateLabel}</span>
            <span>{plate.caption[locale]}</span>
          </figcaption>
        </figure>

        <div className="reveal-line lg:col-span-7">
          <p className="editorial-kicker text-[#E4EBFF]">{copy.kicker}</p>
          <h2 className="font-display mt-3 text-3xl font-medium leading-[1.14] text-paper sm:text-5xl">
            {copy.heading}
          </h2>

          <div className="mt-8 grid gap-6 border-t border-paper/25 pt-8 md:grid-cols-2">
            <p className="prose-reading text-paper">{copy.bodyPrimary}</p>
            <p className="prose-reading text-[#E4EBFF]">{copy.bodySecondary}</p>
          </div>

          <div className="mt-8 pt-2">
            <TransitionLink
              locale={locale}
              href="/journey"
              transitionTypes={['nav-forward']}
              className="inline-flex min-h-[48px] items-center gap-3 border border-ink bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-200 hover:border-paper hover:bg-paper hover:text-ink"
            >
              <span>{copy.linkLabel}</span>
              <DirectionalArrow />
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
