import { SectionHeader } from '../../components/SectionHeader.jsx';

export function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeader eyebrow="À propos" title="Une plateforme construite pour la progression durable" description="Elite Fitness Hub est née d’une idée simple: rendre le coaching premium mesurable, accessible et motivant." />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl bg-white p-8 shadow-soft dark:bg-gray-900">
          <h2 className="text-2xl font-extrabold text-secondary dark:text-white">Mission</h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Aider chaque membre à transformer ses objectifs en actions hebdomadaires: entraînement, nutrition, récupération et feedback coach.</p>
        </div>
        <div className="rounded-xl bg-white p-8 shadow-soft dark:bg-gray-900">
          <h2 className="text-2xl font-extrabold text-secondary dark:text-white">Vision</h2>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Créer le hub de référence pour la musculation moderne, avec des données utiles et une expérience humaine.</p>
        </div>
      </div>
    </section>
  );
}

