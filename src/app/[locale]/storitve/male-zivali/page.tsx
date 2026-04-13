import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.maleZivali' });
  return { title: t('title'), description: t('description') };
}

export default function MaleZivaliPage() {
  const t = useTranslations('services.maleZivali');

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('generalCare')}>
        <p>{t('generalCareDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('diagnostics')}>
        <p>{t('diagnosticsDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('surgery')}>
        <p>{t('surgeryDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('dental')}>
        <p>{t('dentalDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('hospital')}>
        <p>{t('hospitalDesc')}</p>
      </ContentBlock>
    </ServicePageLayout>
  );
}
