'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { CLINIC } from '@/lib/constants';
import { Separator } from '@/components/ui/separator';

const SERVICE_LINKS = [
  { slug: 'male-zivali', key: 'maleZivali' },
  { slug: 'velike-zivali', key: 'velikeZivali' },
  { slug: 'ortopedija', key: 'ortopedija' },
  { slug: 'kirurgija', key: 'kirurgija' },
  { slug: 'kardiologija', key: 'kardiologija' },
  { slug: 'onkologija', key: 'onkologija' },
  { slug: 'dermatologija', key: 'dermatologija' },
  { slug: 'stomatologija', key: 'stomatologija' },
  { slug: 'ddd', key: 'ddd' },
] as const;

export function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');
  const ts = useTranslations('services');
  const tc = useTranslations('contact');
  const locale = useLocale();
  const prefix = `/${locale}`;

  return (
    <footer className="bg-brand-950 text-slate-100">
      <div className="container-wide section-padding">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
                <span className="text-lg font-bold">MZ</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold leading-tight text-white">MZ Vet</span>
                <span className="text-[10px] leading-tight text-slate-400">
                  Veterinarska klinika
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {t('tagline')}
            </p>
            <div className="space-y-1 text-xs text-slate-500">
              <p>{CLINIC.company}</p>
              <p>MŠ: {CLINIC.legal.ms}</p>
              <p>ID za DDV: {CLINIC.legal.ddv}</p>
              <p>TRR: {CLINIC.legal.trr}</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t('ourServices')}
            </h3>
            <ul className="space-y-2">
              {SERVICE_LINKS.map(({ slug, key }) => (
                <li key={slug}>
                  <Link
                    href={`${prefix}/storitve/${slug}`}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {ts(`${key}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t('quickLinks')}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href={prefix} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {tn('home')}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/ekipa`} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {tn('team')}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/cenik`} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {tn('pricing')}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/blog`} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {tn('blog')}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/dezurni-veterinar`} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {tn('emergency')}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/kontakt`} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {tn('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t('contactInfo')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <span>
                  {CLINIC.address.street}
                  <br />
                  {CLINIC.address.zip} {CLINIC.address.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${CLINIC.phone.main}`}
                  className="flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-slate-500" />
                  {CLINIC.phone.mainDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <div>
                  <p>{tc('weekdays')}: {CLINIC.hours.weekdays}</p>
                  <p>{tc('saturday')}: {CLINIC.hours.saturday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {CLINIC.company}. {t('rights')}</p>
          <Link href={`${prefix}/pravilnik-o-zasebnosti`} className="transition-colors hover:text-slate-300">
            {t('privacy')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
