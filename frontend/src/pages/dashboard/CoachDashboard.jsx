import { MessageCircle, NotebookPen, Salad, TrendingUp, Users } from 'lucide-react';
import { StatCard } from '../../components/StatCard.jsx';

export function CoachDashboard() {
  const members = ['Sara Amrani', 'Yassine Rami', 'Meryem B.', 'Hugo Martin'];
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={Users} label="Membres assignés" value="42" trend="+6 ce mois" />
        <StatCard icon={NotebookPen} label="Programmes actifs" value="18" />
        <StatCard icon={Salad} label="Plans nutrition" value="24" />
        <StatCard icon={MessageCircle} label="Messages" value="12" trend="4 urgents" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
          <h2 className="text-xl font-extrabold text-secondary dark:text-white">Membres à examiner</h2>
          <div className="mt-5 grid gap-3">
            {members.map((member, index) => (
              <div key={member} className="flex items-center justify-between rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                <div><p className="font-bold">{member}</p><p className="text-sm text-gray-500">Progression semaine {index + 4}</p></div>
                <TrendingUp className="text-primary" />
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
          <h2 className="text-xl font-extrabold text-secondary dark:text-white">Créer un programme</h2>
          <div className="mt-5 grid gap-3">
            {['Titre', 'Objectif', 'Niveau', 'Durée en semaines', 'Exercices, séries, répétitions, repos'].map((placeholder) => (
              <input key={placeholder} placeholder={placeholder} className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

