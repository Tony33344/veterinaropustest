'use client';

import { useTranslations } from 'next-intl';
import { Phone, Clock, MapPin, AlertTriangle } from 'lucide-react';
import { Section, SectionHeader } from '@/components/shared/section';
import { Button } from '@/components/ui/button';
import { CLINIC } from '@/lib/constants';

export default function EmergencyPage() {
  const t = useTranslations('emergency');

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-600 to-red-700 text-white">
        <div className="container-wide py-16 text-center sm:py-20">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
            {t('title')}
          </h1>
          <p className="mt-3 text-lg text-white/80">{t('subtitle')}</p>

          <div className="mx-auto mt-10 grid max-w-lg gap-4 sm:grid-cols-2">
            <a
              href={`tel:${CLINIC.phone.emergencySmall}`}
              className="flex flex-col items-center gap-2 rounded-2xl bg-white/10 p-6 backdrop-blur transition-colors hover:bg-white/20"
            >
              <Phone className="h-6 w-6" />
              <span className="text-sm font-medium text-white/80">{t('smallAnimals')}</span>
              <span className="text-2xl font-bold">{CLINIC.phone.emergencySmallDisplay}</span>
            </a>
            <a
              href={`tel:${CLINIC.phone.emergencyLarge}`}
              className="flex flex-col items-center gap-2 rounded-2xl bg-white/10 p-6 backdrop-blur transition-colors hover:bg-white/20"
            >
              <Phone className="h-6 w-6" />
              <span className="text-sm font-medium text-white/80">{t('largeAnimals')}</span>
              <span className="text-2xl font-bold">{CLINIC.phone.emergencyLargeDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-2xl space-y-8">
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="mb-3 flex items-center gap-2.5">
              <Clock className="h-5 w-5 text-brand-600" />
              <h2 className="font-serif text-lg font-semibold">{t('title')}</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t('description')}
            </p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="mb-3 flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-brand-600" />
              <h2 className="font-serif text-lg font-semibold">{t('coverageTitle')}</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t('coverage')}
            </p>
          </div>

          <div className="text-center">
            <Button variant="coral" size="xl" asChild>
              <a href={`tel:${CLINIC.phone.emergencySmall}`}>
                <Phone className="mr-2 h-5 w-5" />
                {t('callNow')}
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
