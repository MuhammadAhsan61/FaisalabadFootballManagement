import { Link, NavLink } from 'react-router-dom'
import { ArrowLeft, LayoutDashboard, LogOut, Menu, Shield, Trophy } from 'lucide-react'
import { useState } from 'react'
import logo from '@/assets/logo.png'

const roleInfo = {
  player: { name: 'Player', color: 'bg-blue-100 text-blue-700', icon: Trophy },
  coach: { name: 'Coach', color: 'bg-amber-100 text-amber-700', icon: Trophy },
  admin: { name: 'Association Admin', color: 'bg-violet-100 text-violet-700', icon: Shield },
  owner: { name: 'Web Owner', color: 'bg-green-100 text-green-700', icon: Shield },
}

const DashboardLayout = ({ role, children }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const info = roleInfo[role]
  const RoleIcon = info.icon
  const rolePath = `/dashboard/${role}`

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-slate-900">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#0B1220] px-5 py-6 transition-transform lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Link to="/" className="flex items-center gap-3 px-2">
          <img src={logo} alt="" className="h-11 w-11 object-contain" />
          <span>
            <span className="block text-sm font-black tracking-wide text-white">PUNJAB <span className="text-green-400">FOOTBALL</span></span>
            <span className="block text-[9px] tracking-[0.24em] text-slate-400">CLUBS ASSOCIATION</span>
          </span>
        </Link>

        <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Signed in as</p>
          <div className="mt-3 flex items-center gap-3">
            <span className={`grid h-10 w-10 place-items-center rounded-lg ${info.color}`}><RoleIcon size={20} /></span>
            <div>
              <p className="text-sm font-bold text-white">{info.name}</p>
              <p className="mt-0.5 text-xs text-slate-400">Dashboard preview</p>
            </div>
          </div>
        </div>

        <nav className="mt-8 space-y-2" aria-label="Dashboard navigation">
          <NavLink
            to={rolePath}
            end
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${isActive ? 'bg-green-500 text-[#0B1220]' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
          >
            <LayoutDashboard size={18} />
            Overview
          </NavLink>
        </nav>

        <div className="mt-auto space-y-2 border-t border-white/10 pt-5">
          <Link to="/dashboard" className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white">
            <ArrowLeft size={18} />
            Switch role
          </Link>
          <Link to="/" className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white">
            <LogOut size={18} />
            Back to website
          </Link>
        </div>
      </aside>

      {menuOpen && <button type="button" aria-label="Close navigation" className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={() => setMenuOpen(false)} />}

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">
          <button type="button" onClick={() => setMenuOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open navigation">
            <Menu size={22} />
          </button>
          <div className="hidden lg:block">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Punjab Football</p>
            <p className="mt-1 text-sm font-bold text-slate-800">{info.name} dashboard</p>
          </div>
          <span className={`ml-auto rounded-full px-3 py-1.5 text-xs font-bold ${info.color}`}>{info.name}</span>
        </header>
        <main className="mx-auto max-w-7xl p-5 sm:p-8">{children}</main>
      </div>
    </div>
  )
}

export default DashboardLayout
