export function StatGrid({ stats }: { stats: { value: React.ReactNode; label: string }[] }) {
  return (
    <dl className="grid sm:grid-cols-3 gap-10 text-center">
      {stats.map((stat) => (
        <div key={stat.label} className="reveal flex flex-col-reverse justify-end">
          <dt className="mt-2 text-lg text-slate-300">{stat.label}</dt>
          <dd className="font-heading font-bold text-5xl lg:text-7xl leading-none text-chess-accent">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
