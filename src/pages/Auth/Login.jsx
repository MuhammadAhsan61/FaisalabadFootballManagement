import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react'
import logo from '@/assets/logo.png'

const Login = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    password: '',
    remember: false,
  })
  const [errors, setErrors] = useState({})

  const updateField = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address'
    }
    if (!form.password) {
      nextErrors.password = 'Enter your password'
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    navigate('/dashboard')
  }

  const fieldClass = (name) =>
    `mt-2 h-12 w-full rounded-lg border bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-500/10 ${
      errors[name] ? 'border-red-400' : 'border-slate-200'
    }`

  return (
    <main className="min-h-screen bg-[#EAF0EC] lg:p-5">
      <div className="mx-auto grid min-h-screen max-w-[1440px] overflow-hidden bg-white lg:min-h-[calc(100vh-40px)] lg:grid-cols-[38%_62%] lg:rounded-2xl lg:shadow-[0_24px_70px_rgba(15,23,42,0.14)]">
        <section className="relative hidden overflow-hidden bg-[#0B1220] px-12 py-10 lg:flex lg:flex-col xl:px-16">
          <div className="absolute inset-0 opacity-20" aria-hidden="true">
            <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full border-[44px] border-green-500" />
            <div className="absolute right-[-180px] top-[-180px] h-[480px] w-[480px] rounded-full border-[70px] border-white/20" />
          </div>

          <Link to="/" className="relative flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 object-contain" />
            <div>
              <p className="text-lg font-black tracking-wide text-white">
                PUNJAB <span className="text-green-400">FOOTBALL</span>
              </p>
              <p className="text-[9px] tracking-[0.28em] text-slate-400">CLUBS ASSOCIATION</p>
            </div>
          </Link>

          <div className="relative my-auto max-w-md">
            <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-green-500 text-[#0B1220]">
              <Trophy size={25} strokeWidth={2.5} />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-green-400">
              Club portal
            </p>
            <h1 className="mt-4 text-4xl font-black leading-[1.12] text-white xl:text-5xl">
              Welcome back to{' '}
              <span className="text-green-400">the pitch.</span>
            </h1>
            <p className="mt-6 max-w-sm text-base leading-7 text-slate-300">
              Manage your club, players and fixtures from one secure place.
            </p>

            <div className="mt-10 space-y-4">
              {[
                'Club profile management',
                'Player and coach records',
                'Fixtures and match updates',
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 text-sm font-semibold text-white">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-green-500/15 text-green-400">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Punjab Football Clubs Association
          </p>
        </section>

        <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:min-h-0 lg:px-12 lg:py-8 xl:px-16">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-green-700"
            >
              <ArrowLeft size={17} />
              Back to website
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md py-10 lg:my-auto lg:py-4">
            <div className="mb-8">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-green-100 text-green-700 lg:mx-0">
                <ShieldCheck size={28} />
              </div>
              <p className="mt-6 text-xs font-black uppercase tracking-[0.22em] text-green-700">
                Club login
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#0B1220]">
                Sign in to your account
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Enter your club credentials to continue.
              </p>
            </div>

            <div className="space-y-5">
              <label className="block text-sm font-bold text-slate-700">
                Email address
                <div className="relative">
                  <Mail className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    className={`${fieldClass('email')} pl-11`}
                    type="email"
                    autoComplete="email"
                    placeholder="club@example.com"
                  />
                </div>
                {errors.email && (
                  <span className="mt-1 block text-xs font-normal text-red-500">{errors.email}</span>
                )}
              </label>

              <label className="block text-sm font-bold text-slate-700">
                Password
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="password"
                    value={form.password}
                    onChange={updateField}
                    className={`${fieldClass('password')} pl-11`}
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                  />
                </div>
                {errors.password && (
                  <span className="mt-1 block text-xs font-normal text-red-500">{errors.password}</span>
                )}
              </label>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  name="remember"
                  type="checkbox"
                  checked={form.remember}
                  onChange={updateField}
                  className="h-4 w-4 rounded border-slate-300 accent-green-600"
                />
                Remember me
              </label>
              <Link
                to="/auth/forgot-password"
                className="text-sm font-bold text-green-700 hover:text-green-800"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="mt-7 h-12 w-full rounded-lg bg-green-600 text-sm font-bold text-white shadow-[0_12px_24px_rgba(22,163,74,0.18)] transition hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/20"
            >
              Sign in
            </button>

            <div className="mt-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                New club?
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <Link
              to="/auth/register"
              className="mt-6 flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-bold text-slate-700 transition hover:border-green-500 hover:text-green-700"
            >
              <Users size={18} />
              Register your club
            </Link>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Login