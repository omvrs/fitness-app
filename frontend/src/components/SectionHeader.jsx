export function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow && <p className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">{eyebrow}</p>}
      <h2 className="text-3xl font-extrabold text-secondary dark:text-white md:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-gray-600 dark:text-gray-300">{description}</p>}
    </div>
  );
}

