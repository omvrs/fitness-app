export function StatCard({ icon: Icon, label, value, trend }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-gray-900">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          <p className="mt-2 text-2xl font-extrabold text-secondary dark:text-white">{value}</p>
        </div>
        {Icon && <div className="rounded-xl bg-primary/10 p-3 text-primary"><Icon size={22} /></div>}
      </div>
      {trend && <p className="mt-4 text-sm font-semibold text-emerald-600">{trend}</p>}
    </div>
  );
}

