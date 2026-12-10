'use client';

import { useEffect, useState } from 'react';
import type { AppLocale } from '@/i18n/routing';
import { formatCityTime } from '@/lib/format';

type CityClockProps = {
  locale: AppLocale;
  londonLabel: string;
  ammanLabel: string;
};

export function CityClock({ locale, londonLabel, ammanLabel }: CityClockProps) {
  const [times, setTimes] = useState<{ london: string; amman: string } | null>(null);

  useEffect(() => {
    const update = () => {
      setTimes({
        london: formatCityTime('Europe/London', locale),
        amman: formatCityTime('Asia/Amman', locale),
      });
    };
    update();
    const intervalId = window.setInterval(update, 15_000);
    return () => window.clearInterval(intervalId);
  }, [locale]);

  return (
    <div className="font-archival-mono flex items-center gap-3 text-xs text-stone">
      <span>
        {londonLabel}{' '}
        <bdi dir="ltr" className="text-ink">
          {times ? times.london : '--:--'}
        </bdi>
      </span>
      <span aria-hidden="true" className="text-stone-soft">
        /
      </span>
      <span>
        {ammanLabel}{' '}
        <bdi dir="ltr" className="text-ink">
          {times ? times.amman : '--:--'}
        </bdi>
      </span>
    </div>
  );
}
