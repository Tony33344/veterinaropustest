'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, Phone, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CLINIC } from '@/lib/constants';

interface ServicePageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function ServicePageLayout({ title, description, children }: ServicePageLayoutProps) {
  const t = useTranslations('nav');
  const locale = useLocale();

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-slate-50 to-background">
        <div className="container-wide py-12 sm:py-16">
          <Link
            href={`/${locale}/storitve`}
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t('services')}
          </Link>
          <h1 className="max-w-2xl font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="forest" size="lg" asChild>
              <Link href={`/${locale}/kontakt`}>
                <CalendarCheck className="mr-2 h-4 w-4" />
                {t('bookNow')}
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={`tel:${CLINIC.phone.main}`}>
                <Phone className="mr-2 h-4 w-4" />
                {CLINIC.phone.mainDisplay}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container-narrow py-12 sm:py-16">
        <div className="prose prose-slate max-w-none">
          {children}
        </div>
      </section>
    </>
  );
}

interface ContentBlockProps {
  title: string;
  children: ReactNode;
}

export function ContentBlock({ title, children }: ContentBlockProps) {
  return (
    <div className="mb-10">
      <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">{title}</h2>
      <div className="text-base leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}
