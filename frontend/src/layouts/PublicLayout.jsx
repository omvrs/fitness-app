import { Link, NavLink, Outlet } from 'react-router-dom';
import { Dumbbell, Facebook, Instagram, Languages, Moon, Sun, Twitter } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../store/ThemeContext.jsx';
import { Button } from '../components/Button.jsx';
import { languages } from '../utils/i18n.js';

const nav = [
  ['/', 'Accueil'],
  ['/programmes', 'Programmes'],
  ['/nutrition', 'Nutrition'],
  ['/coachs', 'Coachs'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact'],
];

export function PublicLayout() {
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState('fr');

  return (
    <div className="min-h-screen bg-canvas text-ink dark:bg-secondary dark:text-gray-100">
      <header className="sticky top-0 z-40 border-b border-gray-200/70 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-secondary/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-3 text-xl font-extrabold text-secondary dark:text-white">
            <span className="rounded-xl bg-primary p-2 text-white"><Dumbbell size={24} /></span>
            Elite Fitness Hub
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `rounded-xl px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10'}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm dark:border-white/10 md:flex">
              <Languages size={16} />
              <select value={language} onChange={(event) => setLanguage(event.target.value)} className="bg-transparent focus:outline-none">
                {Object.entries(languages).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
              </select>
            </div>
            <button aria-label="Changer le thème" onClick={toggleTheme} className="focus-ring rounded-xl border border-gray-200 p-3 dark:border-white/10">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/connexion" className="hidden md:block"><Button>Connexion</Button></Link>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-gray-200 bg-white dark:border-white/10 dark:bg-gray-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-3 text-xl font-extrabold"><Dumbbell className="text-primary" />Elite Fitness Hub</div>
            <p className="max-w-md text-sm text-gray-600 dark:text-gray-400">Programmes, nutrition, coaching et analytics réunis pour progresser avec méthode.</p>
          </div>
          <div className="text-sm">
            <h4 className="mb-3 font-bold">Plateforme</h4>
            <div className="grid gap-2 text-gray-600 dark:text-gray-400">
              <Link to="/a-propos">À propos</Link>
              <Link to="/programmes">Programmes</Link>
              <Link to="/nutrition">Plans nutritionnels</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-3 font-bold">Social</h4>
            <div className="flex gap-3 text-primary"><Instagram /><Facebook /><Twitter /></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

