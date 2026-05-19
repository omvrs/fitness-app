import { Button } from '../../components/Button.jsx';

export function ForgotPasswordPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20">
      <div className="rounded-xl bg-white p-8 shadow-soft dark:bg-gray-900">
        <h1 className="text-3xl font-extrabold text-secondary dark:text-white">Réinitialisation du mot de passe</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">Saisis ton email pour recevoir un lien sécurisé.</p>
        <input placeholder="email@exemple.com" className="mt-6 w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
        <Button className="mt-4 w-full">Envoyer le lien</Button>
      </div>
    </section>
  );
}

