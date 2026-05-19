import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CreditCard, Dumbbell, FileDown, Settings, Star, Users } from 'lucide-react';
import { StatCard } from '../../components/StatCard.jsx';

const revenue = [
  { month: 'Jan', amount: 8200 },
  { month: 'Fév', amount: 9400 },
  { month: 'Mar', amount: 11200 },
  { month: 'Avr', amount: 13400 },
  { month: 'Mai', amount: 15100 },
];

export function AdminDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={Users} label="Utilisateurs" value="18,420" trend="+12.4%" />
        <StatCard icon={Dumbbell} label="Programmes" value="86" />
        <StatCard icon={CreditCard} label="Revenus" value="151k€" trend="+18%" />
        <StatCard icon={Star} label="Avis" value="4.9/5" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-secondary dark:text-white">Rapports revenus</h2>
            <button className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white"><FileDown size={16} className="inline" /> Export PDF/Excel</button>
          </div>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#E11D48" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
          <h2 className="text-xl font-extrabold text-secondary dark:text-white">Gestion</h2>
          <div className="mt-5 grid gap-3">
            {['Utilisateurs', 'Coachs', 'Programmes', 'Plans alimentaires', 'Blog', 'Témoignages', 'Abonnements', 'Paramètres système'].map((item) => (
              <button key={item} className="flex items-center justify-between rounded-xl bg-gray-50 p-4 text-left font-semibold dark:bg-gray-800">
                {item}<Settings size={18} className="text-primary" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

