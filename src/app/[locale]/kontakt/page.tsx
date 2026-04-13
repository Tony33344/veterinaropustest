'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Clock, Phone, Navigation, Mail } from 'lucide-react';
import { Section, SectionHeader } from '@/components/shared/section';
import { Button } from '@/components/ui/button';
import { CLINIC } from '@/lib/constants';

export default function ContactPage() {
  const t = useTranslations('contact');
  const te = useTranslations('emergency');

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${CLINIC.coordinates.lat},${CLINIC.coordinates.lng}`;

  return (
    <>
      <Section>
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact form */}
          <div className="rounded-2xl border border-border/60 bg-card p-8">
            <h3 className="mb-6 font-serif text-xl font-semibold">{t('sendMessage')}</h3>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                  {t('name')}
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                  {t('email')}
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                  {t('messageLabel')}
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                  required
                />
              </div>
              <Button variant="forest" size="lg" type="submit" className="w-full">
                <Mail className="mr-2 h-4 w-4" />
                {t('send')}
              </Button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-brand-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-base font-semibold">{t('address')}</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {CLINIC.address.street}<br />
                {CLINIC.address.zip} {CLINIC.address.city}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t('location')}
              </p>
              <Button variant="outline" size="sm" asChild className="mt-4">
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation className="mr-1.5 h-3.5 w-3.5" />
                  {t('getDirections')}
                </a>
              </Button>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-brand-600">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-base font-semibold">{t('hours')}</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('weekdays')}</span>
                  <span className="font-medium">{CLINIC.hours.weekdays}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('saturday')}</span>
                  <span className="font-medium">{CLINIC.hours.saturday}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('sunday')}</span>
                  <span className="font-medium text-brand-600">{t('closed')}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-brand-600">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-base font-semibold">{t('phone')}</h3>
              </div>
              <div className="space-y-2">
                <a
                  href={`tel:${CLINIC.phone.main}`}
                  className="block text-lg font-semibold text-slate-700 hover:text-slate-900"
                >
                  {CLINIC.phone.mainDisplay}
                </a>
                <div className="text-sm text-muted-foreground">
                  <p>{te('smallAnimals')}: <a href={`tel:${CLINIC.phone.emergencySmall}`} className="font-medium text-brand-600 hover:underline">{CLINIC.phone.emergencySmallDisplay}</a></p>
                  <p>{te('largeAnimals')}: <a href={`tel:${CLINIC.phone.emergencyLarge}`} className="font-medium text-brand-600 hover:underline">{CLINIC.phone.emergencyLargeDisplay}</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Map */}
      <div className="h-[400px] w-full">
        <iframe
          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2756.5!2d${CLINIC.coordinates.lng}!3d${CLINIC.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDM0JzM0LjAiTiAxNcKwMzgnMTYuMCJF!5e0!3m2!1ssl!2ssi!4v1`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Veterinarska klinika Pesnica"
        />
      </div>
    </>
  );
}
