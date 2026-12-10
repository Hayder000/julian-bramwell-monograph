'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { CloseCrossIcon, DirectionalArrow, MenuLinesIcon } from '@/components/ui/Icons';
import { LanguageSwitch } from './LanguageSwitch';
import { TransitionLink, buildLocalizedHref } from './TransitionLink';

export type NavItem = {
  key: string;
  href: string;
  label: string;
  index: string;
};

type MobileNavDrawerProps = {
  locale: AppLocale;
  items: NavItem[];
  siteName: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  menuTitle: string;
  menuSubtitle: string;
  switchLabel: string;
  switchAriaLabel: string;
};

export function MobileNavDrawer({
  locale,
  items,
  siteName,
  menuOpenLabel,
  menuCloseLabel,
  menuTitle,
  menuSubtitle,
  switchLabel,
  switchAriaLabel,
}: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${locale}/`;
  const isRtl = locale === 'ar';

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 border border-ink/30 px-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent md:hidden"
          aria-label={menuOpenLabel}
        >
          <MenuLinesIcon />
          <span>{menuOpenLabel}</span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40 transition-opacity" />
        <Dialog.Content
          dir={isRtl ? 'rtl' : 'ltr'}
          className={cn(
            'fixed inset-y-0 end-0 z-50 flex w-[min(90vw,24rem)] flex-col justify-between border-s border-rule-strong bg-paper p-6 text-ink shadow-2xl',
            'pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]',
            'overscroll-contain focus:outline-none',
          )}
        >
          <div>
            <div className="flex items-start justify-between border-b border-rule pb-4">
              <div>
                <Dialog.Title className="font-display text-2xl font-medium text-ink">
                  {menuTitle}
                </Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-stone">
                  {menuSubtitle}
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label={menuCloseLabel}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-ink/30 text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <CloseCrossIcon />
                </button>
              </Dialog.Close>
            </div>

            <nav aria-label={menuTitle} className="mt-6">
              <ul className="divide-y divide-rule border-y border-rule">
                {items.map((item) => {
                  const target = buildLocalizedHref(locale, item.href);
                  const active =
                    item.href === '/'
                      ? pathname === `/${locale}/` || pathname === `/${locale}`
                      : pathname.startsWith(target);

                  return (
                    <li key={item.key}>
                      <TransitionLink
                        locale={locale}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[52px] items-center justify-between py-3 transition-colors',
                          active ? 'text-accent' : 'text-ink hover:text-accent',
                        )}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-archival-mono text-xs text-stone">
                            {item.index}
                          </span>
                          <span className="font-display text-2xl font-medium">{item.label}</span>
                        </span>
                        <DirectionalArrow className={active ? 'text-accent' : 'text-stone'} />
                      </TransitionLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-rule pt-4">
            <span className="text-sm text-stone">{siteName}</span>
            <LanguageSwitch locale={locale} label={switchLabel} ariaLabel={switchAriaLabel} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
