import type { MetadataRoute } from 'next';
import { getAllWorks, getAllWritingEntries } from '@/data/repository';
import { getSiteUrl, normalizeLocalizedPath } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  const staticRoutes = ['', 'works', 'journey', 'writing', 'contact'];
  const workRoutes = getAllWorks().map((work) => `works/${work.slug}`);
  const writingRoutes = getAllWritingEntries().map((entry) => `writing/${entry.slug}`);
  const allRoutes = [...staticRoutes, ...workRoutes, ...writingRoutes];

  return allRoutes.flatMap((route) => {
    const enUrl = `${origin}${normalizeLocalizedPath('en', route)}`;
    const arUrl = `${origin}${normalizeLocalizedPath('ar', route)}`;
    return [
      {
        url: enUrl,
        lastModified: '2026-12-10',
        alternates: {
          languages: {
            en: enUrl,
            ar: arUrl,
          },
        },
      },
      {
        url: arUrl,
        lastModified: '2026-12-10',
        alternates: {
          languages: {
            en: enUrl,
            ar: arUrl,
          },
        },
      },
    ];
  });
}
