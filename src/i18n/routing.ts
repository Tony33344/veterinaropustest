import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['si', 'en', 'de'] as const,
  defaultLocale: 'si',
  localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];
