import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.dermatologija' });
  return { title: t('title'), description: t('description') };
}

export default function DermatologijaPage() {
  const t = useTranslations('services.dermatologija');

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('title')}>
        <p>{t('description')}</p>
      </ContentBlock>
    </ServicePageLayout>
  );
}
