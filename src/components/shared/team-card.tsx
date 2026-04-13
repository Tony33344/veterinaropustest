import { User } from 'lucide-react';
import { cn } from '@/lib/utils';

const TEAM_PHOTOS: Record<string, string> = {
  gasper: '/images/gasper-trojner-veterinar-dr-vet-med-500.webp',
  carolin: '/images/carolin-trojner-veterinarka-mag-vet-med-500.webp',
  tomaz: '/images/tomaz-sumenjak-veterinar-dr-vet-med-500.webp',
  ana: '/images/ana-kikl-veterinarski-tehnik-250.webp',
};

interface TeamCardProps {
  id?: string;
  name: string;
  title: string;
  bio: string;
  specializations: string;
  className?: string;
}

export function TeamCard({ id, name, title, bio, specializations, className }: TeamCardProps) {
  const photo = id ? TEAM_PHOTOS[id] : undefined;

  return (
    <div
      className={cn(
        'group rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5',
        className
      )}
    >
      {photo ? (
        <img
          src={photo}
          alt={name}
          className="mb-5 h-48 w-full rounded-2xl object-cover object-top"
        />
      ) : (
        <div className="mb-5 flex h-48 w-full items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <User className="h-16 w-16" />
        </div>
      )}
      <h3 className="font-serif text-lg font-semibold text-foreground">{name}</h3>
      <p className="mb-3 text-sm font-medium text-brand-600">{title}</p>
      <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{bio}</p>
      <div className="rounded-lg bg-slate-50 px-3 py-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          {specializations}
        </p>
      </div>
    </div>
  );
}
