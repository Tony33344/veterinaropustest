import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.kirurgija' });
  return { title: t('title'), description: t('description') };
}

export default function KirurgijaPage() {
  const t = useTranslations('services.kirurgija');

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('title')}>
        <p>{t('description')}</p>
      </ContentBlock>
    </ServicePageLayout>
  );
}
