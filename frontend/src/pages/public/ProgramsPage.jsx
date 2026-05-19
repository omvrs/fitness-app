import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProgramCard } from '../../components/ProgramCard.jsx';
import { SectionHeader } from '../../components/SectionHeader.jsx';
import { programs } from '../../data/mockData.js';

export function ProgramsPage() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => programs.filter((program) => `${program.title} ${program.goal} ${program.level}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeader eyebrow="Programmes" title="Bibliothèque d’entraînement" description="Prise de masse, perte de poids, force, CrossFit, entraînement à domicile et débutant." />
      <div className="mb-8 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm dark:bg-gray-900">
        <Search className="text-gray-400" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un objectif, niveau ou programme" className="w-full bg-transparent focus:outline-none" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((program) => <ProgramCard key={program.title} program={program} />)}
      </div>
    </section>
  );
}

