import type { AppLocale } from '@/i18n/routing';

export function formatCityTime(
  timeZone: 'Europe/London' | 'Asia/Amman',
  locale: AppLocale,
): string {
  const formatter = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-JO' : 'en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    numberingSystem: 'latn',
  });
  return formatter.format(new Date());
}

export function formatArchivalDate(isoDate: string, locale: AppLocale): string {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-JO' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    numberingSystem: 'latn',
  }).format(date);
}

export function formatIndexNumber(num: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(num);
}
