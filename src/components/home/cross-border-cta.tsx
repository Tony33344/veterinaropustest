'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { MapPin, BadgePercent, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CrossBorderCta() {
  const t = useTranslations('crossBorder');
  const tp = useTranslations('nav');
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-brand-900 to-brand-800">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-white blur-3xl" />
      </div>
      <div className="container-wide relative z-10 flex flex-col items-center gap-8 py-16 text-center lg:flex-row lg:text-left">
        <div className="flex-1">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-200">
            <span>🇦🇹</span>
            <span>🇸🇮</span>
            <BadgePercent className="h-3.5 w-3.5" />
            30–60% Ersparnis
          </div>
          <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
            {t('title')}
          </h2>
          <p className="mt-3 max-w-xl text-base text-slate-300">
            {t('subtitle')}
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4" />
            Pesnica pri Mariboru — 15 min. Šentilj/Spielfeld
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="coral" size="lg" asChild>
            <Link href={`/${locale}/cenik`}>
              {tp('pricing')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            asChild
            className="border-2 border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <Link href={`/${locale}/kontakt`}>{tp('contact')}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
