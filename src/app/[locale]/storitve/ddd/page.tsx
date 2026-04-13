import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.ddd' });
  return { title: t('title'), description: t('description') };
}

export default function DDDPage() {
  const t = useTranslations('services.ddd');

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('title')}>
        <p>{t('intro')}</p>
      </ContentBlock>

      <ContentBlock title={t('deratizacija')}>
        <p>{t('deratizacijaDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('dezinsekcija')}>
        <p>{t('dezinsekcijaDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('dezinfekcija')}>
        <p>{t('dezinfekcijaDesc')}</p>
      </ContentBlock>
    </ServicePageLayout>
  );
}
