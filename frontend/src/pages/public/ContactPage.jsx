import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Button } from '../../components/Button.jsx';

export function ContactPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-[1fr_0.8fr]">
      <div className="rounded-xl bg-white p-8 shadow-soft dark:bg-gray-900">
        <p className="font-bold uppercase tracking-wider text-primary">Contact</p>
        <h1 className="mt-2 text-4xl font-extrabold text-secondary dark:text-white">Parle-nous de ton objectif</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <input placeholder="Nom" className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
          <input placeholder="Email" className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950" />
          <textarea placeholder="Message" rows="5" className="rounded-xl border border-gray-200 px-4 py-3 dark:border-white/10 dark:bg-gray-950 md:col-span-2" />
        </div>
        <Button className="mt-6"><MessageCircle size={18} /> Envoyer</Button>
      </div>
      <div className="grid gap-6">
        <div className="rounded-xl bg-secondary p-6 text-white">
          <MapPin className="text-accent" /><p className="mt-3 font-bold">Google Maps</p><div className="mt-4 h-56 rounded-xl bg-white/10" />
        </div>
        <div className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
          <p className="flex items-center gap-3"><Mail className="text-primary" /> hello@elitefitnesshub.com</p>
          <p className="mt-3 flex items-center gap-3"><Phone className="text-primary" /> +33 1 23 45 67 89</p>
        </div>
      </div>
    </section>
  );
}

