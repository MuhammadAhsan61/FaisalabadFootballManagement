const StatCard = ({ label, value, detail, icon: Icon, accent = 'bg-green-100 text-green-700' }) => (
  <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-semibold text-slate-500">{label}</p>
        <p className="mt-3 text-3xl font-black tracking-tight text-[#0B1220]">{value}</p>
      </div>
      {Icon && <span className={`grid h-11 w-11 place-items-center rounded-lg ${accent}`}><Icon size={21} /></span>}
    </div>
    {detail && <p className="mt-3 text-xs text-slate-500">{detail}</p>}
  </article>
)

export default StatCard
