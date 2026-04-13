'use client';

import { useTranslations } from 'next-intl';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function NewsletterCta() {
  const t = useTranslations('newsletter');

  return (
    <section className="bg-slate-50/60">
      <div className="container-narrow py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <Mail className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-serif text-2xl font-bold text-foreground sm:text-3xl">
          {t('title')}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
          {t('subtitle')}
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            placeholder={t('placeholder')}
            className="flex-1 rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
            required
          />
          <Button variant="forest" size="lg" type="submit">
            {t('subscribe')}
          </Button>
        </form>
      </div>
    </section>
  );
}
