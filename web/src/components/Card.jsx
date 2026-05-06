const colorMap = {
  blue: 'text-brand-500 bg-brand-100/80 dark:bg-brand-500/15',
  green: 'text-emerald-500 bg-emerald-100/80 dark:bg-emerald-500/15',
  red: 'text-rose-500 bg-rose-100/80 dark:bg-rose-500/15',
  yellow: 'text-amber-500 bg-amber-100/80 dark:bg-amber-500/15',
}

export default function Card({ title, value, icon, color = 'blue' }) {
  return (
    <div className="rounded-[24px] p-5 shadow-soft card-surface">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className={`${colorMap[color] || colorMap.blue} inline-flex h-14 w-14 items-center justify-center rounded-3xl text-3xl shadow-glow`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
