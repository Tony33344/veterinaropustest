'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Section } from '@/components/shared/section';
import { ShoppingBag, Truck, ShieldCheck, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CATEGORIES = [
  { key: 'food', emoji: '🍖' },
  { key: 'supplements', emoji: '💊' },
  { key: 'hygiene', emoji: '🧴' },
  { key: 'accessories', emoji: '🦴' },
  { key: 'antiparasitics', emoji: '🛡️' },
  { key: 'dental', emoji: '🦷' },
] as const;

const FEATURED = [
  {
    key: 'royalCanin',
    image: '/images/klinika-za-male-zivali-pesnica-maribor-4.webp',
    price: '32,90 €',
    oldPrice: '39,90 €',
  },
  {
    key: 'nexgard',
    image: '/images/klinika-za-male-zivali-pesnica-maribor-3.webp',
    price: '28,50 €',
    oldPrice: null,
  },
  {
    key: 'dentalKit',
    image: '/images/stomatologija-psov-mack-zobje.webp',
    price: '18,90 €',
    oldPrice: '24,90 €',
  },
  {
    key: 'jointSupport',
    image: '/images/ortopedija-psa-macka-operacija-TPLO.webp',
    price: '22,50 €',
    oldPrice: null,
  },
] as const;

const PERKS = [
  { key: 'quality', icon: ShieldCheck },
  { key: 'delivery', icon: Truck },
  { key: 'advice', icon: ShoppingBag },
] as const;

export default function TrgovinaPage() {
  const t = useTranslations('shop');
  const locale = useLocale();

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white">
        <div className="container-wide py-16 text-center sm:py-20">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            {t('title')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('subtitle')}
          </p>

          {/* Perks */}
          <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-3">
            {PERKS.map(({ key, icon: Icon }) => (
              <div key={key} className="flex flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-foreground">{t(`perks.${key}.title`)}</span>
                <span className="text-xs text-muted-foreground">{t(`perks.${key}.desc`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <Section>
        <h2 className="mb-8 text-center font-serif text-2xl font-bold text-foreground sm:text-3xl">
          {t('categories.title')}
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map(({ key, emoji }) => (
            <button
              key={key}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-brand-200 hover:shadow-md"
            >
              <span className="text-3xl">{emoji}</span>
              <span className="text-sm font-medium text-foreground">{t(`categories.${key}`)}</span>
            </button>
          ))}
        </div>
      </Section>

      {/* Featured Products */}
      <section className="bg-slate-50/60">
        <div className="container-wide section-padding">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
              {t('featured.title')}
            </h2>
            <span className="hidden items-center gap-1.5 text-sm font-medium text-brand-600 sm:flex">
              <Tag className="h-4 w-4" />
              {t('featured.badge')}
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED.map(({ key, image, price, oldPrice }) => (
              <div
                key={key}
                className="group overflow-hidden rounded-2xl border border-border/60 bg-white transition-all hover:border-brand-200 hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={image}
                    alt={t(`featured.${key}.name`)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {oldPrice && (
                    <span className="absolute left-3 top-3 rounded-full bg-brand-500 px-2.5 py-1 text-xs font-bold text-white">
                      {t('featured.sale')}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-xs text-muted-foreground">{t(`featured.${key}.brand`)}</p>
                  <h3 className="mt-1 font-medium text-foreground">{t(`featured.${key}.name`)}</h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-foreground">{price}</span>
                    {oldPrice && (
                      <span className="text-sm text-muted-foreground line-through">{oldPrice}</span>
                    )}
                  </div>
                  <Button variant="forest" size="sm" className="mt-4 w-full">
                    {t('featured.addToCart')}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <Section>
        <div className="rounded-3xl bg-gradient-to-r from-brand-900 to-brand-800 px-8 py-14 text-center text-white sm:px-16">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">{t('cta.title')}</h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-300">{t('cta.body')}</p>
          <Button variant="coral" size="lg" asChild className="mt-8">
            <Link href={`/${locale}/kontakt`}>
              {t('cta.contact')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
