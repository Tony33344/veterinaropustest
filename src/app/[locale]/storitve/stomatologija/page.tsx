import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ServicePageLayout, ContentBlock } from '@/components/shared/service-page-layout';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services.stomatologija' });
  return { title: t('title'), description: t('description') };
}

export default function StomatologijaPage() {
  const t = useTranslations('services.stomatologija');

  const equipment = t.raw('equipmentList') as string[];
  const procedures = t.raw('proceduresList') as string[];

  return (
    <ServicePageLayout title={t('title')} description={t('description')}>
      <ContentBlock title={t('hygiene')}>
        <p>{t('hygieneDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('when')}>
        <p>{t('whenDesc')}</p>
      </ContentBlock>

      <ContentBlock title={t('equipment')}>
        <ul className="list-inside list-disc space-y-2">
          {equipment.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </ContentBlock>

      <ContentBlock title={t('procedures')}>
        <ul className="list-inside list-disc space-y-2">
          {procedures.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </ContentBlock>
    </ServicePageLayout>
  );
}
