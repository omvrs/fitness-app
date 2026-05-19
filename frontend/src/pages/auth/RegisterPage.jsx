import { Button } from '../../components/Button.jsx';

export function RegisterPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <div className="rounded-xl bg-white p-8 shadow-soft dark:bg-gray-900">
        <p className="font-bold uppercase tracking-wider text-primary">Inscription</p>
        <h1 className="mt-2 text-3xl font-extrabold text-secondary dark:text-white">Créer ton compte Elite</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <input placeholder="Nom complet" className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
          <input placeholder="Email" className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
          <input placeholder="Mot de passe" type="password" className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
          <input placeholder="Objectif principal" className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
        </div>
        <Button className="mt-6">Créer le compte</Button>
      </div>
    </section>
  );
}

