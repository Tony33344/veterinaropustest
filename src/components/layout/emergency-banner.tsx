'use client';

import { useTranslations } from 'next-intl';
import { Phone } from 'lucide-react';
import { CLINIC } from '@/lib/constants';

export function EmergencyBanner() {
  const t = useTranslations('emergency');

  return (
    <div className="bg-brand-950 text-white">
      <div className="container-wide flex flex-col items-center justify-between gap-2 py-2 sm:flex-row">
        <div className="flex items-center gap-2 text-xs font-medium sm:text-sm">
          <span className="hidden rounded bg-red-500 px-2 py-0.5 text-xs font-bold uppercase tracking-wider sm:inline-block">
            24/7
          </span>
          <span className="text-slate-300">{t('subtitle')}</span>
        </div>
        <div className="flex items-center gap-4 text-xs sm:gap-6 sm:text-sm">
          <a
            href={`tel:${CLINIC.phone.emergencySmall}`}
            className="flex items-center gap-1.5 font-semibold transition-colors hover:text-brand-300"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="text-slate-400">{t('smallAnimals')}:</span>
            {CLINIC.phone.emergencySmallDisplay}
          </a>
          <a
            href={`tel:${CLINIC.phone.emergencyLarge}`}
            className="flex items-center gap-1.5 font-semibold transition-colors hover:text-brand-300"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="text-slate-400">{t('largeAnimals')}:</span>
            {CLINIC.phone.emergencyLargeDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
