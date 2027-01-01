import { ArrowRight, CalendarDays, CheckCircle2, Clock3 } from 'lucide-react'
import StatCard from './StatCard'

const DashboardOverview = ({ title, description, stats, scheduleTitle = 'Upcoming schedule', schedule, activityTitle = 'Recent activity', activity }) => (
  <div>
    <div className="mb-8">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-green-700">Overview</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0B1220]">{title}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
    </div>

    <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-slate-900">{scheduleTitle}</h2>
            <p className="mt-1 text-xs text-slate-500">Keep up with what is happening next.</p>
          </div>
          <CalendarDays size={20} className="text-green-700" />
        </div>
        <div className="mt-5 divide-y divide-slate-100">
          {schedule.map((item) => (
            <article key={`${item.date}-${item.title}`} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-green-50 text-center">
                <span className="text-[10px] font-bold uppercase text-green-700">{item.month}</span>
                <span className="-mt-1 text-lg font-black text-slate-900">{item.date}</span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold text-slate-800">{item.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500"><Clock3 size={13} />{item.time}</p>
              </div>
              <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 sm:inline-flex">{item.type}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-slate-900">{activityTitle}</h2>
          <ArrowRight size={18} className="text-slate-400" />
        </div>
        <div className="mt-5 space-y-5">
          {activity.map((item) => (
            <div className="flex gap-3" key={`${item.title}-${item.time}`}>
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green-50 text-green-700">
                <CheckCircle2 size={17} />
              </span>
              <div>
                <p className="text-sm font-semibold leading-5 text-slate-800">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
)

export default DashboardOverview
