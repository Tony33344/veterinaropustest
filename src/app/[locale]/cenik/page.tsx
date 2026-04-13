'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Phone, BadgePercent, ArrowRight, Info } from 'lucide-react';
import { Section, SectionHeader } from '@/components/shared/section';
import { Button } from '@/components/ui/button';
import { CLINIC } from '@/lib/constants';
import Link from 'next/link';

const PRICE_DATA = [
  { key: 'consultation', si: '€20–€50', en: '€20–€50', de: '€20–€50', at: '€30–€80', savings: '~40%' },
  { key: 'vaccination', si: '€25–€50', en: '€25–€50', de: '€25–€50', at: '€40–€90', savings: '~40%' },
  { key: 'neuteringMale', si: '€80–€150', en: '€80–€150', de: '€80–€150', at: '€120–€150', savings: '~30%' },
  { key: 'spayingFemale', si: '€150–€250', en: '€150–€250', de: '€150–€250', at: '€250–€270', savings: '~35%' },
  { key: 'xray', si: '€25–€70', en: '€25–€70', de: '€25–€70', at: '€36–€110', savings: '~40%' },
  { key: 'bloodPanel', si: '€30–€60', en: '€30–€60', de: '€30–€60', at: '€60–€90', savings: '~45%' },
  { key: 'dentalCleaning', si: '€80–€300', en: '€80–€300', de: '€80–€300', at: '€120–€500+', savings: '~40%' },
  { key: 'emergencyConsult', si: '€50–€100', en: '€50–€100', de: '€50–€100', at: '€80–€150', savings: '~35%' },
  { key: 'hipSurgery', si: '€800–€2.500', en: '€800–€2,500', de: '€800–€2.500', at: '€1.500–€4.000', savings: '~50%' },
];

export default function PricingPage() {
  const t = useTranslations('pricing');
  const locale = useLocale() as 'si' | 'en' | 'de';
  const isGerman = locale === 'de';

  return (
    <>
      <Section>
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        {/* Disclaimer */}
        <div className="mb-10 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p className="text-sm leading-relaxed text-amber-800">{t('disclaimer')}</p>
        </div>

        {/* Price table */}
        <div className="overflow-hidden rounded-2xl border border-border/60">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="px-6 py-4 font-semibold text-foreground">
                    {isGerman ? t('comparison.service') : locale === 'en' ? 'Service' : 'Storitev'}
                  </th>
                  <th className="px-6 py-4 font-semibold text-foreground">
                    {isGerman ? t('comparison.ourClinic') : locale === 'en' ? 'Our clinic' : 'Naša klinika'}
                  </th>
                  {isGerman && (
                    <>
                      <th className="px-6 py-4 font-semibold text-foreground">
                        {t('comparison.austria')}
                      </th>
                      <th className="px-6 py-4 font-semibold text-brand-600">
                        {t('comparison.savings')}
                      </th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {PRICE_DATA.map((row) => (
                  <tr key={row.key} className="transition-colors hover:bg-muted/50">
                    <td className="px-6 py-3.5 font-medium text-foreground">
                      {isGerman ? t(`comparison.${row.key}`) : locale === 'en' ? t(`comparison.${row.key}`) : t(`comparison.${row.key}`)}
                    </td>
                    <td className="px-6 py-3.5 font-semibold text-slate-700">
                      {row[locale] || row.si}
                    </td>
                    {isGerman && (
                      <>
                        <td className="px-6 py-3.5 text-muted-foreground">{row.at}</td>
                        <td className="px-6 py-3.5">
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-600">
                            <BadgePercent className="h-3 w-3" />
                            {row.savings}
                          </span>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button variant="forest" size="lg" asChild>
            <a href={`tel:${CLINIC.phone.main}`}>
              <Phone className="mr-2 h-4 w-4" />
              {t('callForPrice')}
            </a>
          </Button>
        </div>
      </Section>

      {/* German cross-border package */}
      {isGerman && (
        <Section className="bg-gradient-to-br from-brand-900 to-brand-950 text-white">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm text-slate-300">
              <span>🇦🇹</span>
              <span>🇸🇮</span>
              Grenzpaket
            </div>
            <h2 className="font-serif text-3xl font-bold">{t('crossBorderPackage.title')}</h2>
            <p className="mt-3 text-slate-300">{t('crossBorderPackage.subtitle')}</p>

            <div className="mt-8 rounded-2xl bg-white/10 p-6 text-left backdrop-blur">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
                {t('crossBorderPackage.includes')}
              </h3>
              <ul className="space-y-2">
                {(t.raw('crossBorderPackage.items') as string[]).map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-200">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-xs text-white">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="text-2xl font-bold text-white">{t('crossBorderPackage.price')}</p>
                  <p className="text-xs text-slate-400">{t('crossBorderPackage.vs')}</p>
                </div>
                <Button variant="coral" size="lg" asChild>
                  <Link href={`/${locale}/kontakt`}>
                    {t('crossBorderPackage.cta')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
