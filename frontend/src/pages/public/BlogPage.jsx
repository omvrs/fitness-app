import { Search } from 'lucide-react';
import { blogPosts } from '../../data/mockData.js';

export function BlogPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-bold uppercase tracking-wider text-primary">Blog</p>
          <h1 className="mt-2 text-4xl font-extrabold text-secondary dark:text-white">Entraînement, nutrition, suppléments, motivation et récupération</h1>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm dark:bg-gray-900"><Search size={18} /><input placeholder="Rechercher" className="bg-transparent focus:outline-none" /></div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.title} className="rounded-xl bg-white p-6 shadow-soft dark:bg-gray-900">
            <p className="text-sm font-bold text-primary">{post.category}</p>
            <h2 className="mt-3 text-2xl font-bold text-secondary dark:text-white">{post.title}</h2>
            <p className="mt-4 text-gray-500">{post.read} • tags • commentaires</p>
          </article>
        ))}
      </div>
    </section>
  );
}

