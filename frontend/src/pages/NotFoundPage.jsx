import { Link } from 'react-router-dom';
import { Button } from '../components/Button.jsx';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 text-center dark:bg-secondary dark:text-white">
      <div>
        <p className="text-8xl font-extrabold text-primary">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">Page introuvable</h1>
        <Link to="/"><Button className="mt-6">Retour accueil</Button></Link>
      </div>
    </main>
  );
}

