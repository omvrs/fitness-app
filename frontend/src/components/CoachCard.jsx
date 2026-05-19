import { Star } from 'lucide-react';

export function CoachCard({ coach }) {
  return (
    <article className="rounded-xl border border-gray-100 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-gray-900">
      <img className="h-64 w-full rounded-xl object-cover" src={coach.image} alt={coach.name} loading="lazy" />
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-secondary dark:text-white">{coach.name}</h3>
          <span className="flex items-center gap-1 text-sm font-bold text-accent"><Star size={16} fill="currentColor" />{coach.rating}</span>
        </div>
        <p className="mt-1 font-semibold text-primary">{coach.specialty}</p>
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{coach.bio}</p>
      </div>
    </article>
  );
}

