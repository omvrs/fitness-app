import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Activity, Camera, Droplets, HeartPulse, Scale, Utensils } from 'lucide-react';
import { StatCard } from '../../components/StatCard.jsx';
import { progressData } from '../../data/mockData.js';

export function MemberDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={Activity} label="Entraînement du jour" value="Push A" trend="Poitrine • épaules • triceps" />
        <StatCard icon={Utensils} label="Calories restantes" value="640" trend="145g protéines planifiées" />
        <StatCard icon={Scale} label="Poids actuel" value="78.6 kg" trend="-3.4 kg en 6 semaines" />
        <StatCard icon={Droplets} label="Eau" value="1.8 L" trend="Objectif 2.8 L" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
          <h2 className="text-xl font-extrabold text-secondary dark:text-white">Graphiques de progression</h2>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="weight" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#E11D48" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="#E11D48" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="poids" stroke="#E11D48" fill="url(#weight)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
          <h2 className="text-xl font-extrabold text-secondary dark:text-white">Calculateur IMC</h2>
          <div className="mt-5 grid gap-3">
            <input value="178 cm" readOnly className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
            <input value="78.6 kg" readOnly className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
            <div className="rounded-xl bg-primary p-5 text-white"><HeartPulse /> <p className="mt-2 text-3xl font-extrabold">24.8</p><p>Zone saine</p></div>
          </div>
        </section>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {['Photo face', 'Photo profil', 'Photo dos'].map((label) => (
          <div key={label} className="rounded-xl border-2 border-dashed border-gray-200 bg-white p-6 text-center dark:border-white/10 dark:bg-gray-900">
            <Camera className="mx-auto text-primary" />
            <p className="mt-3 font-semibold">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

