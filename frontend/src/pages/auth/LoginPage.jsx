import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button.jsx';
import { useAuth } from '../../store/AuthContext.jsx';

const schema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Minimum 6 caractères'),
});

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: 'member@elitefitnesshub.com', password: 'password' },
  });

  async function onSubmit(values) {
    const user = await login(values);
    navigate(`/dashboard/${user.role === 'admin' ? 'admin' : user.role === 'coach' ? 'coach' : 'membre'}`);
  }

  return (
    <section className="mx-auto grid min-h-[calc(100vh-160px)] max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
      <div>
        <p className="font-bold uppercase tracking-wider text-primary">Connexion sécurisée</p>
        <h1 className="mt-3 text-4xl font-extrabold text-secondary dark:text-white">Reprends ton plan là où tu l’as laissé.</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300">Sanctum côté API, rôles admin/coach/membre et profil centralisé.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl bg-white p-8 shadow-soft dark:bg-gray-900">
        <label className="text-sm font-semibold">Email</label>
        <input className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" {...register('email')} />
        {errors.email && <p className="mt-1 text-sm text-primary">{errors.email.message}</p>}
        <label className="mt-5 block text-sm font-semibold">Mot de passe</label>
        <input type="password" className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" {...register('password')} />
        {errors.password && <p className="mt-1 text-sm text-primary">{errors.password.message}</p>}
        <div className="mt-4 flex items-center justify-between text-sm">
          <Link to="/mot-de-passe-oublie" className="font-semibold text-primary">Mot de passe oublié ?</Link>
          <Link to="/inscription" className="font-semibold">Créer un compte</Link>
        </div>
        <Button className="mt-6 w-full" disabled={isSubmitting}>{isSubmitting ? 'Connexion...' : 'Se connecter'}</Button>
      </form>
    </section>
  );
}

