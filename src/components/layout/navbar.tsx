'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/shared/language-switcher';
import { cn } from '@/lib/utils';
import { CLINIC } from '@/lib/constants';

const SERVICE_KEYS = [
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

export function Navbar() {
  const t = useTranslations('nav');
  const ts = useTranslations('services');
  const locale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const prefix = `/${locale}`;

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav className="container-wide flex h-24 items-center justify-between">
        {/* Logo */}
        <Link href={prefix} className="flex items-center gap-2.5">
          <img
            src="/images/VETERINAR-MZ-VET-main-logo.jpg"
            alt="MZ Vet — Veterinarska klinika"
            className="h-[84px] w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          <Link
            href={prefix}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
          >
            {t('home')}
          </Link>

          {/* Services dropdown */}
          <div className="relative">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              onBlur={() => setTimeout(() => setServicesOpen(false), 200)}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
            >
              {t('services')}
              <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', servicesOpen && 'rotate-180')} />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full z-50 mt-1 w-64 rounded-xl border bg-background p-2 shadow-lg">
                {SERVICE_KEYS.map(({ slug, key }) => (
                  <Link
                    key={slug}
                    href={`${prefix}/storitve/${slug}`}
                    className="block rounded-lg px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
                    onClick={() => setServicesOpen(false)}
                  >
                    {ts(`${key}.title`)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={`${prefix}/ekipa`}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
          >
            {t('team')}
          </Link>
          <Link
            href={`${prefix}/cenik`}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
          >
            {t('pricing')}
          </Link>
          <Link
            href={`${prefix}/nasveti`}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
          >
            {t('tips')}
          </Link>
          <Link
            href={`${prefix}/trgovina`}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
          >
            {t('shop')}
          </Link>
          <Link
            href={`${prefix}/blog`}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
          >
            {t('blog')}
          </Link>
          <Link
            href={`${prefix}/kontakt`}
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
          >
            {t('contact')}
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <a
            href={`tel:${CLINIC.phone.emergencySmall}`}
            className="hidden items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100 md:flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {t('emergency')}
          </a>

          <Button variant="forest" size="sm" asChild className="hidden sm:inline-flex">
            <Link href={`${prefix}/kontakt`}>{t('bookNow')}</Link>
          </Button>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-foreground/70 hover:bg-muted lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t bg-background lg:hidden">
          <div className="container-wide space-y-1 py-4">
            <Link
              href={prefix}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
            >
              {t('home')}
            </Link>

            <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('services')}
            </div>
            {SERVICE_KEYS.map(({ slug, key }) => (
              <Link
                key={slug}
                href={`${prefix}/storitve/${slug}`}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-6 py-2 text-sm text-foreground/70 hover:bg-muted hover:text-foreground"
              >
                {ts(`${key}.title`)}
              </Link>
            ))}

            <Link
              href={`${prefix}/ekipa`}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
            >
              {t('team')}
            </Link>
            <Link
              href={`${prefix}/cenik`}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
            >
              {t('pricing')}
            </Link>
            <Link
              href={`${prefix}/nasveti`}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
            >
              {t('tips')}
            </Link>
            <Link
              href={`${prefix}/trgovina`}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
            >
              {t('shop')}
            </Link>
            <Link
              href={`${prefix}/blog`}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
            >
              {t('blog')}
            </Link>
            <Link
              href={`${prefix}/kontakt`}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
            >
              {t('contact')}
            </Link>

            <div className="flex gap-2 px-3 pt-3">
              <Button variant="destructive" size="sm" asChild className="flex-1">
                <a href={`tel:${CLINIC.phone.emergencySmall}`}>
                  <Phone className="mr-1.5 h-3.5 w-3.5" />
                  {t('emergency')}
                </a>
              </Button>
              <Button variant="forest" size="sm" asChild className="flex-1">
                <Link href={`${prefix}/kontakt`} onClick={() => setMobileOpen(false)}>
                  {t('bookNow')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
