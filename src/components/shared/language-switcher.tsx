'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LOCALES, type Locale } from '@/lib/constants';

const FLAG_LABELS: Record<Locale, { flag: string; label: string }> = {
  si: { flag: '🇸🇮', label: 'SL' },
  en: { flag: '🇬🇧', label: 'EN' },
  de: { flag: '🇦🇹', label: 'DE' },
};

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(newLocale: Locale) {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  }

  return (
    <div className="flex items-center gap-1">
      {LOCALES.map((loc) => (
        <button
          key={loc}
          onClick={() => switchLocale(loc)}
          className={cn(
            'flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors',
            locale === loc
              ? 'bg-brand-50 text-brand-700'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
          )}
          aria-label={`Switch to ${FLAG_LABELS[loc].label}`}
        >
          <span className="text-sm">{FLAG_LABELS[loc].flag}</span>
          <span className="hidden sm:inline">{FLAG_LABELS[loc].label}</span>
        </button>
      ))}
    </div>
  );
}
