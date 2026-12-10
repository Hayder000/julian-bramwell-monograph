import { Fragment, ViewTransition } from 'react';
import type { WritingEntry } from '@/data/types';
import type { AppLocale } from '@/i18n/routing';
import { formatArchivalDate } from '@/lib/format';
import { TransitionLink } from '@/components/layout/TransitionLink';
import { DirectionalArrow } from '@/components/ui/Icons';

type EssayReaderProps = {
  locale: AppLocale;
  entry: WritingEntry;
  previous: WritingEntry | null;
  next: WritingEntry | null;
  copy: {
    backToWriting: string;
    kindLabel: string;
    minutesLabel: string;
    citationLabel: string;
    footnotesHeading: string;
    returnToText: string;
    previousWork: string;
    nextWork: string;
  };
};

function renderParagraphWithFootnotes(paragraph: string) {
  const parts = paragraph.split(/(\[\d+\])/g);
  return parts.map((part, idx) => {
    const match = /^\[(\d+)\]$/.exec(part);
    if (!match) {
      return <Fragment key={idx}>{part}</Fragment>;
    }
    const id = match[1];
    return (
      <sup key={idx} id={`ref-${id}`} className="scroll-mt-32 px-0.5">
        <a
          href={`#fn-${id}`}
          className="font-archival-mono text-xs font-medium text-accent underline underline-offset-2 hover:text-ink"
        >
          [{id}]
        </a>
      </sup>
    );
  });
}

export function EssayReader({ locale, entry, previous, next, copy }: EssayReaderProps) {
  const content = entry[locale];

  return (
    <ViewTransition
      key={entry.slug}
      enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'fade-in' }}
      exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'fade-out' }}
      default="none"
    >
      <article className="mx-auto max-w-[1380px] px-4 py-8 sm:px-8 md:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
          <TransitionLink
            locale={locale}
            href="/writing"
            prefetch={true}
            transitionTypes={['nav-back']}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            <DirectionalArrow className="rotate-180" />
            <span>{copy.backToWriting}</span>
          </TransitionLink>

          <span className="font-archival-mono text-xs text-stone">
            TEXT {entry.indexCode} · {copy.minutesLabel}
          </span>
        </div>

        <header className="mx-auto mt-10 max-w-4xl border-b border-rule-strong pb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-stone">
            <span className="border border-rule px-2.5 py-0.5">{copy.kindLabel}</span>
            <span className="font-archival-mono">{formatArchivalDate(entry.dateISO, locale)}</span>
            <span>·</span>
            <span>{content.venue}</span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:text-6xl">
            {content.title}
          </h1>

          <p className="prose-reading mt-5 text-stone">{content.deck}</p>

          <dl className="mt-6 border-t border-rule pt-4 text-xs text-stone">
            <dt className="editorial-kicker inline">{copy.citationLabel}: </dt>
            <dd className="inline text-ink">{content.citation}</dd>
          </dl>
        </header>

        <div className="mx-auto mt-10 max-w-[68ch] space-y-7">
          <blockquote className="border-y border-rule-strong py-6 font-display text-2xl italic leading-snug text-ink sm:text-3xl">
            “{content.pullQuote}”
          </blockquote>

          {content.paragraphs.map((paragraph, index) => (
            <p key={index} className="prose-reading text-ink/90">
              {renderParagraphWithFootnotes(paragraph)}
            </p>
          ))}

          {entry.footnotes.length > 0 && (
            <aside
              aria-labelledby="footnotes-heading"
              className="mt-12 border-t border-rule-strong pt-8"
            >
              <h2 id="footnotes-heading" className="editorial-kicker">
                {copy.footnotesHeading}
              </h2>
              <ol className="mt-4 divide-y divide-rule border-y border-rule">
                {entry.footnotes.map((note) => (
                  <li
                    key={note.id}
                    id={`fn-${note.id}`}
                    className="flex scroll-mt-32 flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-archival-mono text-xs font-medium text-accent">
                        [{note.id}]
                      </span>
                      <span className="text-sm leading-relaxed text-stone">{note[locale]}</span>
                    </div>
                    <a
                      href={`#ref-${note.id}`}
                      className="inline-flex min-h-[44px] shrink-0 items-center text-xs font-medium text-ink underline underline-offset-4 hover:text-accent"
                    >
                      {copy.returnToText}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          )}
        </div>

        <nav
          aria-label="Essay sequence"
          className="mx-auto mt-16 grid max-w-4xl gap-4 border-t border-rule-strong pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <TransitionLink
              locale={locale}
              href={`/writing/${previous.slug}`}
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
            <div className="hidden sm:block" />
          )}

          {next && (
            <TransitionLink
              locale={locale}
              href={`/writing/${next.slug}`}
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
          )}
        </nav>
      </article>
    </ViewTransition>
  );
}
