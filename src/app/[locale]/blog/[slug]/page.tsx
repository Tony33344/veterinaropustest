import { useTranslations } from 'next-intl';
import { Section } from '@/components/shared/section';
import { ArrowLeft, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function BlogPostPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const t = useTranslations('blog');

  return (
    <Section container="narrow">
      <Link
        href={`/${locale}/blog`}
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t('title')}
      </Link>
      <div className="mx-auto max-w-md py-12 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
          <BookOpen className="h-8 w-8" />
        </div>
        <p className="text-muted-foreground">{t('comingSoon')}</p>
      </div>
    </Section>
  );
}
