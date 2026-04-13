import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.kardiologija' });
  return { title: t('title'), description: t('description') };
}

export default function KardiologijaPage() {
  const t = useTranslations('services.kardiologija');

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('title')}>
        <p>{t('description')}</p>
      </ContentBlock>
    </ServicePageLayout>
  );
}
