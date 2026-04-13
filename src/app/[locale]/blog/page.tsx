import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Section, SectionHeader } from '@/components/shared/section';
import { BookOpen } from 'lucide-react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'blog' });
  return { title: t('title') };
}

export default function BlogPage() {
  const t = useTranslations('blog');

  return (
    <Section>
      <SectionHeader title={t('title')} subtitle={t('subtitle')} />
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
          <BookOpen className="h-8 w-8" />
        </div>
        <p className="text-muted-foreground">{t('comingSoon')}</p>
      </div>
    </Section>
  );
}
