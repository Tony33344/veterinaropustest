import { useTranslations } from 'next-intl';
import { Section, SectionHeader } from '@/components/shared/section';
import { CLINIC } from '@/lib/constants';

export default function PrivacyPage() {
  const t = useTranslations('footer');

  return (
    <Section container="narrow">
      <SectionHeader title={t('privacy')} align="left" />
      <div className="prose max-w-none text-muted-foreground">
        <p>
          {CLINIC.company}, {CLINIC.address.street}, {CLINIC.address.zip} {CLINIC.address.city}
        </p>
        <p>MŠ: {CLINIC.legal.ms} | ID za DDV: {CLINIC.legal.ddv}</p>
        <p className="mt-6 text-sm italic">
          Vsebina pravilnika o zasebnosti bo dodana v prihodnji posodobitvi.
        </p>
      </div>
    </Section>
  );
}
