import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.velikeZivali' });
  return { title: t('title'), description: t('description') };
}

export default function VelikeZivaliPage() {
  const t = useTranslations('services.velikeZivali');

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('treatments')}>
        <ul className="list-inside list-disc space-y-2">
          <li>{t('treatments')}</li>
          <li>{t('operations')}</li>
          <li>{t('preventive')}</li>
          <li>{t('insemination')}</li>
          <li>{t('identification')}</li>
          <li>{t('herdHealth')}</li>
        </ul>
      </ContentBlock>

      <ContentBlock title={t('diagnostics')}>
        <p>{t('diagnosticsDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('surgery')}>
        <p>{t('surgeryDesc')}</p>
      </ContentBlock>
    </ServicePageLayout>
  );
}
