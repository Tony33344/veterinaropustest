'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Section, SectionHeader } from '@/components/shared/section';
import { BookOpen, Heart, Shield, Bug, Bone, Thermometer, Scissors, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TIPS = [
  {
    key: 'vaccination',
    icon: Shield,
    image: '/images/klinika-za-male-zivali-pesnica-maribor.webp',
  },
  {
    key: 'nutrition',
    icon: Heart,
    image: '/images/klinika-za-male-zivali-pesnica-maribor-3.webp',
  },
  {
    key: 'parasites',
    icon: Bug,
    image: '/images/dermatologija-psov-mack-furunculosis.webp',
  },
  {
    key: 'dental',
    icon: Bone,
    image: '/images/stomatologija-psov-mack-zobje.webp',
  },
  {
    key: 'emergency',
    icon: Thermometer,
    image: '/images/klinika-za-male-zivali-pesnica-maribor-5.webp',
  },
  {
    key: 'neutering',
    icon: Scissors,
    image: '/images/kastracija-psa-klinika-za-male-zivali-maribor.jpg',
  },
] as const;

export default function NasvetiPage() {
  const t = useTranslations('tips');
  const locale = useLocale();

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white">
        <div className="container-wide py-16 text-center sm:py-20">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <BookOpen className="h-7 w-7" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            {t('title')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Tips Grid */}
      <Section>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TIPS.map(({ key, icon: Icon, image }) => (
            <article
              key={key}
              className="group overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={image}
                  alt={t(`${key}.title`)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-brand-600 backdrop-blur">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
                  {t(`${key}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(`${key}.body`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-slate-50/60">
        <div className="container-narrow py-16 text-center">
          <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
            {t('cta.title')}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
            {t('cta.body')}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="coral" size="lg" asChild>
              <Link href={`/${locale}/kontakt`}>
                <CalendarCheck className="mr-2 h-5 w-5" />
                {t('cta.book')}
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href={`/${locale}/dezurni-veterinar`}>
                {t('cta.emergency')}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
