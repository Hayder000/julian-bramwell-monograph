'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/cn';

type LanguageSwitchProps = {
  locale: AppLocale;
  label: string;
  ariaLabel: string;
  className?: string;
};

export function LanguageSwitch({ locale, label, ariaLabel, className }: LanguageSwitchProps) {
  const pathname = usePathname() || `/${locale}/`;
  const targetLocale: AppLocale = locale === 'en' ? 'ar' : 'en';

  const segments = pathname.split('/').filter(Boolean);
  const rest = segments[0] === 'en' || segments[0] === 'ar' ? segments.slice(1) : segments;
  const targetHref = rest.length > 0 ? `/${targetLocale}/${rest.join('/')}/` : `/${targetLocale}/`;

  return (
    <Link
      href={targetHref}
      aria-label={ariaLabel}
      hrefLang={targetLocale}
      className={cn(
        'inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-ink/30 px-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent',
        className,
      )}
    >
      {label}
    </Link>
  );
}
