import { CoachCard } from '../../components/CoachCard.jsx';
import { SectionHeader } from '../../components/SectionHeader.jsx';
import { coaches } from '../../data/mockData.js';

export function CoachesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeader eyebrow="Coachs" title="Experts certifiés" description="Choisis un coach selon ta spécialité, ton objectif et ton style d’accompagnement." />
      <div className="grid gap-6 md:grid-cols-3">
        {coaches.map((coach) => <CoachCard key={coach.name} coach={coach} />)}
      </div>
    </section>
  );
}

