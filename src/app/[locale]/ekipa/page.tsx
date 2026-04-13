import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Section, SectionHeader } from '@/components/shared/section';
import { TeamCard } from '@/components/shared/team-card';
import { TEAM } from '@/lib/constants';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'team' });
  return { title: t('title') };
}

export default function TeamPage() {
  const t = useTranslations('team');
  const ta = useTranslations('about');

  return (
    <>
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
      </Section>

      <Section className="bg-slate-50/60">
        <SectionHeader title={ta('title')} align="left" />
        <div className="max-w-3xl">
          <p className="text-base leading-relaxed text-muted-foreground">
            {ta('history')}
          </p>
        </div>
      </Section>
    </>
  );
}
