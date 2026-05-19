import { Droplets, ShoppingBasket, Utensils } from 'lucide-react';
import { SectionHeader } from '../../components/SectionHeader.jsx';
import { nutritionPlans } from '../../data/mockData.js';

export function NutritionPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeader eyebrow="Nutrition" title="Plans alimentaires pilotés par les macros" description="Recettes, calories, protéines, glucides, lipides, liste de courses et suivi d’eau." />
      <div className="grid gap-6 md:grid-cols-3">
        {nutritionPlans.map((plan) => (
          <article key={plan.title} className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
            <Utensils className="text-primary" />
            <p className="mt-4 text-sm font-bold text-primary">{plan.tag}</p>
            <h3 className="mt-2 text-2xl font-extrabold text-secondary dark:text-white">{plan.title}</h3>
            <p className="mt-3 text-4xl font-extrabold">{plan.calories} kcal</p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm">
              <span className="rounded-xl bg-gray-100 p-3 dark:bg-gray-800">P {plan.protein}g</span>
              <span className="rounded-xl bg-gray-100 p-3 dark:bg-gray-800">G {plan.carbs}g</span>
              <span className="rounded-xl bg-gray-100 p-3 dark:bg-gray-800">L {plan.fat}g</span>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-secondary p-6 text-white"><ShoppingBasket className="text-accent" /><h3 className="mt-3 text-xl font-bold">Liste de courses automatique</h3></div>
        <div className="rounded-xl bg-primary p-6 text-white"><Droplets className="text-white" /><h3 className="mt-3 text-xl font-bold">Suivi hydratation quotidien</h3></div>
      </div>
    </section>
  );
}

