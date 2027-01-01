import { ArrowUpRight, BadgeCheck, BriefcaseBusiness, Shield, Trophy, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import logo from '@/assets/logo.png'

const roles = [
  { name: 'Player', description: 'View your profile, fixtures and training schedule.', path: 'player', icon: UserRound, color: 'bg-blue-100 text-blue-700' },
  { name: 'Coach', description: 'Manage your squad, sessions and matchday plans.', path: 'coach', icon: Trophy, color: 'bg-amber-100 text-amber-700' },
  { name: 'Association Admin', description: 'Oversee clubs, players and competitions.', path: 'admin', icon: BadgeCheck, color: 'bg-violet-100 text-violet-700' },
  { name: 'Web Owner', description: 'Manage the platform and administrator access.', path: 'owner', icon: BriefcaseBusiness, color: 'bg-green-100 text-green-700' },
]

const DashboardHome = () => (
  <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-5 py-12 sm:px-8">
    <Link to="/" className="mx-auto flex items-center gap-3">
      <img src={logo} alt="" className="h-12 w-12 object-contain" />
      <span>
        <span className="block text-lg font-black tracking-wide text-[#0B1220]">PUNJAB <span className="text-green-600">FOOTBALL</span></span>
        <span className="block text-[9px] tracking-[0.28em] text-slate-500">CLUBS ASSOCIATION</span>
      </span>
    </Link>
    <div className="mt-12 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-green-100 text-green-700"><Shield size={24} /></span>
      <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-green-700">Role dashboards</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">Choose your workspace</h1>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
        Open the dashboard for your role. These views are currently set up with sample data.
      </p>
    </div>
    <div className="mt-9 grid gap-4 sm:grid-cols-2">
      {roles.map(({ name, description, path, icon: Icon, color }) => (
        <Link key={path} to={`/dashboard/${path}`} className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <span className={`grid h-12 w-12 place-items-center rounded-xl ${color}`}><Icon size={23} /></span>
            <ArrowUpRight className="text-slate-300 transition group-hover:text-green-700" size={20} />
          </div>
          <h2 className="mt-5 text-lg font-bold text-slate-900">{name}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
        </Link>
      ))}
    </div>
    <Link to="/" className="mx-auto mt-8 text-sm font-bold text-slate-500 transition hover:text-green-700">Back to website</Link>
  </main>
)

export default DashboardHome
