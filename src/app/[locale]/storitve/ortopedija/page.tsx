import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.ortopedija' });
  return { title: t('title'), description: t('description') };
}

export default function OrtopedijaPage() {
  const t = useTranslations('services.ortopedija');

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('tplo')}>
        <p>{t('tploDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('types')}>
        <p>{t('typesDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('hereditary')}>
        <p>{t('hereditaryDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('signs')}>
        <p>{t('signsDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('operation')}>
        <p>{t('operationDesc')}</p>
      </ContentBlock>
    </ServicePageLayout>
  );
}
