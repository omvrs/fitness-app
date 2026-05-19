import { Clock, Dumbbell, Star } from 'lucide-react';

export function ProgramCard({ program }) {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-2xl dark:bg-gray-900">
      <img className="h-52 w-full object-cover" src={program.image} alt={program.title} loading="lazy" />
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">{program.goal}</span>
          <span className="flex items-center gap-1 font-semibold text-accent"><Star size={16} fill="currentColor" />{program.rating}</span>
        </div>
        <h3 className="text-xl font-bold text-secondary dark:text-white">{program.title}</h3>
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-300">
          <span className="flex items-center gap-1"><Dumbbell size={16} />{program.workouts} séances</span>
          <span className="flex items-center gap-1"><Clock size={16} />{program.duration}</span>
          <span>{program.level}</span>
        </div>
      </div>
    </article>
  );
}

