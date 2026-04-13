import { Hero } from '@/components/home/hero';
import { ServicesGrid } from '@/components/home/services-grid';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { TeamPreview } from '@/components/home/team-preview';
import { Testimonials } from '@/components/home/testimonials';
import { CrossBorderCta } from '@/components/home/cross-border-cta';
import { BlogPreview } from '@/components/home/blog-preview';
import { LocationHours } from '@/components/home/location-hours';
import { NewsletterCta } from '@/components/home/newsletter-cta';
import { JsonLd } from '@/components/shared/json-ld';
import { CLINIC } from '@/lib/constants';

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: CLINIC.name,
    alternateName: CLINIC.company,
    url: CLINIC.url,
    telephone: CLINIC.phone.main,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC.address.street,
      addressLocality: CLINIC.address.city,
      postalCode: CLINIC.address.zip,
      addressCountry: 'SI',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CLINIC.coordinates.lat,
      longitude: CLINIC.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '13:00',
      },
    ],
    foundingDate: '1997',
    description: 'Veterinarska klinika za male in velike živali v Pesnici pri Mariboru. Ortopedija, kirurgija, kardiologija, onkologija, dermatologija, stomatologija. Dežurni veterinar 24/7.',
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <ServicesGrid />
      <WhyChooseUs />
      <TeamPreview />
      <Testimonials />
      <CrossBorderCta />
      <BlogPreview />
      <LocationHours />
      <NewsletterCta />
    </>
  );
}
