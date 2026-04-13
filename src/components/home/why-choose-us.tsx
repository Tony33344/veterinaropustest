'use client';

import { useTranslations } from 'next-intl';
import { Clock, Shield, MapPin, Users, Cpu, Heart } from 'lucide-react';
import { Section, SectionHeader } from '@/components/shared/section';

const FEATURES = [
  { key: 'since1997', icon: Shield },
  { key: 'emergency247', icon: Clock },
  { key: 'coverage', icon: MapPin },
  { key: 'team', icon: Users },
  { key: 'equipment', icon: Cpu },
  { key: 'allAnimals', icon: Heart },
] as const;

export function WhyChooseUs() {
  const t = useTranslations('whyUs');

  return (
    <Section className="bg-slate-50/60">
      <SectionHeader title={t('title')} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ key, icon: Icon }) => (
          <div
            key={key}
            className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-semibold text-foreground">
                {t(key)}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {t(`${key}Desc`)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
