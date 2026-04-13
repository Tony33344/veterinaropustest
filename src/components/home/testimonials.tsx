'use client';

import { useTranslations } from 'next-intl';
import { Star, Quote } from 'lucide-react';
import { Section, SectionHeader } from '@/components/shared/section';

const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 1,
    name: 'Maja K.',
    pet: 'Luna (mačka)',
    rating: 5,
    text: {
      si: 'Izjemna skrb za našo Luno. Ekipa je prijazna, strokovna in vedno na voljo. Priporočam vsem!',
      en: 'Exceptional care for our Luna. The team is friendly, professional, and always available. Highly recommended!',
      de: 'Außergewöhnliche Betreuung für unsere Luna. Das Team ist freundlich, professionell und immer erreichbar. Sehr empfehlenswert!',
    },
  },
  {
    id: 2,
    name: 'Tomaž P.',
    pet: 'Rex (pes)',
    rating: 5,
    text: {
      si: 'Po TPLO operaciji je Rex ponovno poln energije. Hvaležni smo dr. Trojnerju za strokovno izvedbo.',
      en: 'After the TPLO surgery, Rex is full of energy again. We are grateful to Dr. Trojner for the expert procedure.',
      de: 'Nach der TPLO-Operation ist Rex wieder voller Energie. Wir sind Dr. Trojner für den fachmännischen Eingriff dankbar.',
    },
  },
  {
    id: 3,
    name: 'Stefan R.',
    pet: 'Bella (Hund)',
    rating: 5,
    text: {
      si: 'Prišli smo iz Avstrije in prihranili ogromno. Storitev je bila enaka ali boljša kot doma. Odlično!',
      en: 'We came from Austria and saved a fortune. The service was equal to or better than at home. Excellent!',
      de: 'Wir kamen aus Österreich und haben enorm gespart. Der Service war gleich gut oder besser als zu Hause. Ausgezeichnet!',
    },
  },
];

export function Testimonials() {
  const t = useTranslations('testimonials');

  return (
    <Section className="bg-slate-50/60">
      <SectionHeader title={t('title')} subtitle={t('subtitle')} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDER_TESTIMONIALS.map((item) => (
          <div
            key={item.id}
            className="relative rounded-2xl bg-white p-6 shadow-sm"
          >
            <Quote className="absolute right-4 top-4 h-8 w-8 text-slate-200" />
            <div className="mb-3 flex gap-0.5">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              &ldquo;{item.text.si}&rdquo;
            </p>
            <div>
              <p className="text-sm font-semibold text-foreground">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.pet}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
