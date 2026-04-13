import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Section, SectionHeader } from '@/components/shared/section';
import { ServiceCard } from '@/components/shared/service-card';
import { SERVICES } from '@/lib/constants';

const SERVICE_TRANSLATION_KEYS: Record<string, string> = {
  'male-zivali': 'maleZivali',
  'velike-zivali': 'velikeZivali',
  'ortopedija': 'ortopedija',
  'kirurgija': 'kirurgija',
  'kardiologija': 'kardiologija',
  'onkologija': 'onkologija',
  'dermatologija': 'dermatologija',
  'stomatologija': 'stomatologija',
  'ddd': 'ddd',
};

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services' });
  return { title: t('title') };
}

export default function ServicesPage() {
  const t = useTranslations('services');

  return (
    <Section>
      <SectionHeader title={t('title')} subtitle={t('subtitle')} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => {
          const key = SERVICE_TRANSLATION_KEYS[service.slug];
          return (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              icon={service.icon}
              title={t(`${key}.title`)}
              description={t(`${key}.short`)}
            />
          );
        })}
      </div>
    </Section>
  );
}
