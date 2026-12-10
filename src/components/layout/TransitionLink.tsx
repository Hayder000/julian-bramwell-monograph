import Link from 'next/link';
import type { ComponentProps } from 'react';
import type { AppLocale } from '@/i18n/routing';

export function buildLocalizedHref(locale: AppLocale, href: string): string {
  if (href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) {
    return href;
  }

  const [pathnamePart, hashPart] = href.split('#');
  const rawPath = pathnamePart || '/';
  const cleaned = rawPath === '/' ? '' : rawPath.replace(/^\/+|\/+$/g, '');
  const withTrailing = cleaned ? `/${locale}/${cleaned}/` : `/${locale}/`;

  return hashPart ? `${withTrailing}#${hashPart}` : withTrailing;
}

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  locale: AppLocale;
  href: string;
};

export function TransitionLink({ locale, href, ...props }: TransitionLinkProps) {
  const localizedHref = buildLocalizedHref(locale, href);
  return <Link href={localizedHref} {...props} />;
}
