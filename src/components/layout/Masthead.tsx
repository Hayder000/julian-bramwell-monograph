'use client';

import { usePathname } from 'next/navigation';
import { ViewTransition } from 'react';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { CityClock } from './CityClock';
import { LanguageSwitch } from './LanguageSwitch';
import { MobileNavDrawer, type NavItem } from './MobileNavDrawer';
import { TransitionLink, buildLocalizedHref } from './TransitionLink';

type MastheadProps = {
  locale: AppLocale;
  labels: {
    skipToContent: string;
    siteName: string;
    folioTag: string;
    coordinates: string;
    londonCode: string;
    ammanCode: string;
    home: string;
    works: string;
    journey: string;
    writing: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    menuTitle: string;
    menuSubtitle: string;
    switchToOther: string;
    switchAriaLabel: string;
  };
};

export function Masthead({ locale, labels }: MastheadProps) {
  const pathname = usePathname() || `/${locale}/`;

  const navItems: NavItem[] = [
    { key: 'home', href: '/', label: labels.home, index: '00' },
    { key: 'works', href: '/works', label: labels.works, index: '01' },
    { key: 'journey', href: '/journey', label: labels.journey, index: '02' },
    { key: 'writing', href: '/writing', label: labels.writing, index: '03' },
    { key: 'contact', href: '/contact', label: labels.contact, index: '04' },
  ];

  const desktopLinks = navItems.slice(1);

  return (
    <ViewTransition name="masthead">
      <header className="sticky top-0 z-40 border-b border-rule-strong bg-paper/95 pt-[env(safe-area-inset-top)] backdrop-blur-xs">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:min-w-[44px] focus:items-center focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          {labels.skipToContent}
        </a>

        <div className="border-b border-rule">
          <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-8">
            <span className="editorial-kicker">{labels.folioTag}</span>
            <div className="flex items-center gap-4">
              <span className="hidden font-archival-mono text-xs text-stone lg:inline">
                <bdi dir="ltr">{labels.coordinates}</bdi>
              </span>
              <CityClock
                locale={locale}
                londonLabel={labels.londonCode}
                ammanLabel={labels.ammanCode}
              />
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-2.5 sm:px-8">
          <TransitionLink
            locale={locale}
            href="/"
            className="inline-flex min-h-[44px] items-center gap-3 text-ink transition-colors hover:text-accent"
          >
            <span
              aria-hidden="true"
              className="inline-block size-2.5 border border-ink bg-accent"
            />
            <span className="font-display text-2xl font-medium tracking-tight sm:text-[1.75rem]">
              {labels.siteName}
            </span>
          </TransitionLink>

          <nav aria-label={labels.menuTitle} className="hidden items-center gap-1 md:flex">
            {desktopLinks.map((item) => {
              const target = buildLocalizedHref(locale, item.href);
              const active = pathname.startsWith(target);
              return (
                <TransitionLink
                  key={item.key}
                  locale={locale}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-medium transition-colors',
                    active ? 'text-accent' : 'text-ink hover:text-accent',
                  )}
                >
                  <span className="font-archival-mono text-[11px] text-stone">{item.index}</span>
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1.5 h-[1.5px] bg-accent"
                    />
                  )}
                </TransitionLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitch
              locale={locale}
              label={labels.switchToOther}
              ariaLabel={labels.switchAriaLabel}
              className="hidden md:inline-flex"
            />
            <MobileNavDrawer
              locale={locale}
              items={navItems}
              siteName={labels.siteName}
              menuOpenLabel={labels.menuOpen}
              menuCloseLabel={labels.menuClose}
              menuTitle={labels.menuTitle}
              menuSubtitle={labels.menuSubtitle}
              switchLabel={labels.switchToOther}
              switchAriaLabel={labels.switchAriaLabel}
            />
          </div>
        </div>
      </header>
    </ViewTransition>
  );
}
