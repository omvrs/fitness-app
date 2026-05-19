import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bell, BookOpen, CreditCard, Dumbbell, Home, LogOut, MessageCircle, Settings, Users } from 'lucide-react';
import { useAuth } from '../store/AuthContext.jsx';

const links = [
  ['/dashboard/membre', 'Membre', Home],
  ['/dashboard/coach', 'Coach', Users],
  ['/dashboard/admin', 'Admin', Settings],
];

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function signOut() {
    logout();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-canvas dark:bg-secondary">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-gray-950 lg:block">
        <div className="mb-8 flex items-center gap-3 text-xl font-extrabold text-secondary dark:text-white">
          <span className="rounded-xl bg-primary p-2 text-white"><Dumbbell /></span>Elite Hub
        </div>
        <nav className="grid gap-2">
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 font-semibold ${isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10'}`}>
              <Icon size={20} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 grid gap-2 text-sm text-gray-500">
          <span className="flex items-center gap-2"><BookOpen size={16} /> Articles sauvegardés</span>
          <span className="flex items-center gap-2"><MessageCircle size={16} /> Messagerie</span>
          <span className="flex items-center gap-2"><CreditCard size={16} /> Abonnement</span>
        </div>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 px-4 py-4 backdrop-blur dark:border-white/10 dark:bg-gray-950/90">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Connecté en tant que {user?.role}</p>
              <h1 className="text-xl font-extrabold text-secondary dark:text-white">Bonjour, {user?.name}</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="focus-ring rounded-xl border border-gray-200 p-3 dark:border-white/10"><Bell size={18} /></button>
              <button onClick={signOut} className="focus-ring rounded-xl bg-secondary px-4 py-3 text-sm font-semibold text-white"><LogOut size={16} className="inline" /> Quitter</button>
            </div>
          </div>
        </header>
        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

