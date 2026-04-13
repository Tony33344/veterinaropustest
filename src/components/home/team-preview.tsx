'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Section, SectionHeader } from '@/components/shared/section';
import { TeamCard } from '@/components/shared/team-card';
import { Button } from '@/components/ui/button';
import { TEAM } from '@/lib/constants';
import { ArrowRight } from 'lucide-react';

export function TeamPreview() {
  const t = useTranslations('team');
  const tn = useTranslations('nav');
  const locale = useLocale();

  return (
    <Section>
      <SectionHeader title={t('title')} subtitle={t('subtitle')} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((member) => (
          <TeamCard
            key={member.id}
            id={member.id}
            name={member.name}
            title={member.title}
            bio={t(`${member.id}.bio`)}
            specializations={t(`${member.id}.specializations`)}
          />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button variant="outline" size="lg" asChild>
          <Link href={`/${locale}/ekipa`}>
            {tn('team')}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
