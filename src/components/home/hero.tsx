'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Phone, CalendarCheck, Shield, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CLINIC } from '@/lib/constants';

export function Hero() {
  const t = useTranslations('hero');
  const tw = useTranslations('whyUs');
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden">
      {/* Team photo background */}
      <div className="absolute inset-0">
        <img
          src="/images/MZVET_STUDIOMILIMETER_2022_01a.jpg"
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/85 via-brand-950/80 to-brand-950/90" />
      </div>

      <div className="container-wide relative z-10 flex flex-col items-center py-20 text-center sm:py-28 lg:py-36">
        {/* Trust pill */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur">
          <Shield className="h-4 w-4 text-brand-300" />
          <span>Od leta {CLINIC.founded} — zaupanja vredna klinika</span>
        </div>

        <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          {t('title')}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
          {t('subtitle')}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button variant="coral" size="xl" asChild>
            <Link href={`/${locale}/kontakt`}>
              <CalendarCheck className="mr-2 h-5 w-5" />
              {t('cta')}
            </Link>
          </Button>
          <Button
            size="xl"
            asChild
            className="border-2 border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20"
          >
            <a href={`tel:${CLINIC.phone.emergencySmall}`}>
              <Phone className="mr-2 h-5 w-5" />
              {t('emergencyCta')}
            </a>
          </Button>
        </div>

        {/* Trust badges */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-8">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-300">
            <Clock className="h-4 w-4 text-brand-300" />
            <span>{tw('emergency247')}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-300">
            <Shield className="h-4 w-4 text-brand-300" />
            <span>{tw('since1997')}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-300">
            <MapPin className="h-4 w-4 text-brand-300" />
            <span>{tw('coverage')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
