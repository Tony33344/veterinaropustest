'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import {
  PawPrint,
  Beef,
  Bone,
  Scissors,
  HeartPulse,
  Ribbon,
  Scan,
  SmilePlus,
  Bug,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, LucideIcon> = {
  PawPrint,
  Beef,
  Bone,
  Scissors,
  HeartPulse,
  Ribbon,
  Scan,
  SmilePlus,
  Bug,
};

interface ServiceCardProps {
  slug: string;
  icon: string;
  title: string;
  description: string;
  className?: string;
}

export function ServiceCard({ slug, icon, title, description, className }: ServiceCardProps) {
  const locale = useLocale();
  const Icon = ICON_MAP[icon] || PawPrint;

  return (
    <Link
      href={`/${locale}/storitve/${slug}`}
      className={cn(
        'group relative flex flex-col rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5',
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-100">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 font-serif text-lg font-semibold text-foreground">
        {title}
      </h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="flex items-center gap-1.5 text-sm font-medium text-brand-600 transition-colors group-hover:text-brand-700">
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
