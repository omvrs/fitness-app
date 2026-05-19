import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Flame, Target, Trophy } from 'lucide-react';
import { Button } from '../../components/Button.jsx';
import { CoachCard } from '../../components/CoachCard.jsx';
import { ProgramCard } from '../../components/ProgramCard.jsx';
import { SectionHeader } from '../../components/SectionHeader.jsx';
import { blogPosts, coaches, programs, testimonials } from '../../data/mockData.js';

export function HomePage() {
  return (
    <>
      <section className="relative min-h-[86vh] overflow-hidden">
        <img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1800&q=85" alt="Athlètes en salle de sport" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/75 to-secondary/20" />
        <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-center px-4 py-20 text-white">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur"><Flame size={18} className="text-accent" /> Fitness, nutrition et coaching en un seul hub</p>
            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">Transforme ton entraînement en système mesurable.</h1>
            <p className="mt-6 max-w-2xl text-lg text-gray-200">Programmes personnalisés, plans nutritionnels, suivi de progression, chat coach et dashboards avancés pour chaque objectif.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/inscription"><Button>Rejoindre maintenant <ArrowRight size={18} /></Button></Link>
              <Link to="/programmes"><Button variant="ghost">Voir les programmes</Button></Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {[['+18k', 'membres actifs', Target], ['94%', 'taux de complétion', CheckCircle2], ['4.9/5', 'note coachs', Trophy]].map(([value, label, Icon]) => (
            <div key={label} className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
              <Icon className="text-primary" />
              <p className="mt-4 text-3xl font-extrabold text-secondary dark:text-white">{value}</p>
              <p className="text-gray-500 dark:text-gray-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeader eyebrow="Programmes" title="Objectifs clairs, séances précises" description="Hypertrophie, perte de poids, force, CrossFit, maison et débutant avec exercices détaillés." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.slice(0, 3).map((program) => <ProgramCard key={program.title} program={program} />)}
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader eyebrow="Coachs" title="Encadrement expert" description="Des spécialistes pour structurer tes entraînements, ta nutrition et ta récupération." />
          <div className="grid gap-6 md:grid-cols-3">
            {coaches.map((coach) => <CoachCard key={coach.name} coach={coach} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeader eyebrow="Tarifs" title="Un plan pour chaque niveau" />
        <div className="grid gap-6 md:grid-cols-3">
          {['Gratuit', 'Pro', 'Premium'].map((plan, index) => (
            <div key={plan} className={`rounded-xl p-6 shadow-soft ${index === 1 ? 'bg-secondary text-white ring-4 ring-primary/20' : 'bg-white dark:bg-gray-900'}`}>
              <h3 className="text-2xl font-extrabold">{plan}</h3>
              <p className="mt-3 text-4xl font-extrabold">{index === 0 ? '0€' : index === 1 ? '19€' : '49€'}<span className="text-base font-semibold">/mois</span></p>
              <ul className="mt-6 grid gap-3 text-sm">
                <li>Programmes guidés</li>
                <li>Suivi progression</li>
                <li>{index === 2 ? 'Coach dédié + rapports avancés' : 'Support communautaire'}</li>
              </ul>
              <Button className="mt-6 w-full" variant={index === 1 ? 'primary' : 'outline'}>Choisir</Button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-xl bg-white/10 p-6">
              <p>“{item.quote}”</p>
              <footer className="mt-4 font-bold text-accent">{item.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeader eyebrow="Blog" title="Conseils utiles, sans bruit" />
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.title} className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
              <p className="text-sm font-bold text-primary">{post.category}</p>
              <h3 className="mt-3 text-xl font-bold text-secondary dark:text-white">{post.title}</h3>
              <p className="mt-4 text-sm text-gray-500">{post.read}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

