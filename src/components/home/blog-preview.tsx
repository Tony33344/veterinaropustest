'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Calendar } from 'lucide-react';
import { Section, SectionHeader } from '@/components/shared/section';
import { Button } from '@/components/ui/button';

const PLACEHOLDER_POSTS = [
  {
    slug: 'cepljenje-psov',
    date: '2024-12-15',
    title: {
      si: 'Kdaj in kako pogosto cepiti psa?',
      en: 'When and how often to vaccinate your dog?',
      de: 'Wann und wie oft sollte man seinen Hund impfen?',
    },
    excerpt: {
      si: 'Cepljenje je eden najpomembnejših preventivnih ukrepov za zdravje vašega psa. Preberite, kdaj je pravi čas za cepljenje.',
      en: 'Vaccination is one of the most important preventive measures for your dog\'s health. Learn when is the right time.',
      de: 'Impfung ist eine der wichtigsten Präventivmaßnahmen für die Gesundheit Ihres Hundes. Erfahren Sie, wann der richtige Zeitpunkt ist.',
    },
  },
  {
    slug: 'znaki-bolezni-macke',
    date: '2024-12-08',
    title: {
      si: 'Znaki bolezni pri mački — na kaj biti pozoren?',
      en: 'Signs of illness in cats — what to watch for?',
      de: 'Krankheitszeichen bei Katzen — worauf achten?',
    },
    excerpt: {
      si: 'Mačke so mojstri skrivanja bolečine. Naučite se prepoznati zgodnje znake bolezni pri vaši mački.',
      en: 'Cats are masters at hiding pain. Learn to recognise the early signs of illness in your cat.',
      de: 'Katzen sind Meister im Verbergen von Schmerzen. Lernen Sie, frühe Krankheitszeichen zu erkennen.',
    },
  },
  {
    slug: 'ustna-higiena-ljubljenckov',
    date: '2024-12-01',
    title: {
      si: 'Ustna higiena pri hišnih ljubljenčkih',
      en: 'Oral hygiene in household pets',
      de: 'Mundhygiene bei Haustieren',
    },
    excerpt: {
      si: 'Zdravje zob vpliva na celotno zdravje vaše živali. Kako pravilno skrbeti za zobe vašega ljubljenčka?',
      en: 'Dental health affects your pet\'s overall well-being. How to properly care for your pet\'s teeth?',
      de: 'Die Zahngesundheit beeinflusst das allgemeine Wohlbefinden Ihres Tieres. Wie pflegt man die Zähne richtig?',
    },
  },
];

export function BlogPreview() {
  const t = useTranslations('blog');
  const locale = useLocale() as 'si' | 'en' | 'de';

  return (
    <Section>
      <SectionHeader title={t('title')} subtitle={t('subtitle')} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDER_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/${locale}/blog/${post.slug}`}
            className="group rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5"
          >
            <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(post.date).toLocaleDateString(locale === 'si' ? 'sl-SI' : locale, {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-foreground group-hover:text-slate-700">
              {post.title[locale]}
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              {post.excerpt[locale]}
            </p>
            <span className="flex items-center gap-1.5 text-sm font-medium text-brand-600">
              {t('readMore')}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
