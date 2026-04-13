import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.onkologija' });
  return { title: t('title'), description: t('description') };
}

export default function OnkologijaPage() {
  const t = useTranslations('services.onkologija');

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('tumor')}>
        <p>{t('tumorDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('causes')}>
        <p>{t('causesDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('treatment')}>
        <p>{t('treatmentDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('procedure')}>
        <p>{t('procedureDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('therapyTypes')}>
        <div className="space-y-6">
          <div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">{t('surgicalTherapy')}</h3>
            <p>{t('surgicalTherapyDesc')}</p>
          </div>
          <div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">{t('chemotherapy')}</h3>
            <p>{t('chemotherapyDesc')}</p>
          </div>
          <div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">{t('radiation')}</h3>
            <p>{t('radiationDesc')}</p>
          </div>
        </div>
      </ContentBlock>
    </ServicePageLayout>
  );
}
