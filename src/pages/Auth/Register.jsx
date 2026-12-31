import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ImagePlus,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  Trophy,
  UserRound,
  Users,
} from 'lucide-react'
import logo from '@/assets/logo.png'

const initialForm = {
  teamName: '',
  abbreviation: '',
  category: '',
  city: '',
  foundedYear: '',
  contactName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  terms: false,
}

const Register = () => {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [logoPreview, setLogoPreview] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const logoInputRef = useRef(null)

  const updateField = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleLogo = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setLogoPreview(URL.createObjectURL(file))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.teamName.trim()) nextErrors.teamName = 'Enter the team name'
    if (!form.category) nextErrors.category = 'Select a category'
    if (!form.city.trim()) nextErrors.city = 'Enter the team city'
    if (!form.contactName.trim()) nextErrors.contactName = 'Enter the coach name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address'
    }
    if (!form.phone.trim()) nextErrors.phone = 'Enter a contact number'
    if (form.password.length < 8) nextErrors.password = 'Use at least 8 characters'
    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match'
    }
    if (!form.terms) nextErrors.terms = 'Accept the terms to continue'
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    setSubmitted(true)
  }

  const fieldClass = (name) =>
    `mt-2 h-12 w-full rounded-lg border bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-500/10 ${
      errors[name] ? 'border-red-400' : 'border-slate-200'
    }`

  if (submitted) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F4F7F5] px-5 py-10">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-[0_24px_70px_rgba(15,23,42,0.12)] sm:p-12">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700">
            <Check size={32} strokeWidth={3} />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-green-700">
            Registration received
          </p>
          <h1 className="mt-3 text-3xl font-black text-[#0B1220]">
            Welcome to the association
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            Your application for <strong>{form.teamName}</strong> has been submitted.
            We will review the details and contact you at {form.email}.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-[#0B1220] px-6 text-sm font-bold text-white transition hover:bg-green-700"
          >
            Return to homepage
          </Link>
        </div>
      </main>
    )
  }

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
              Join the league
            </p>
            <h1 className="mt-4 text-4xl font-black leading-[1.12] text-white xl:text-5xl">
              Register your team.{' '}
              <span className="text-green-400">Build the future.</span>
            </h1>
            <p className="mt-6 max-w-sm text-base leading-7 text-slate-300">
              Become part of Punjab&apos;s football community and give your club a place on the pitch.
            </p>

            <div className="mt-10 space-y-4">
              {[
                'Official competition entry',
                'Verified club profile',
                'Fixture and player management',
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
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-green-700 lg:hidden"
            >
              <ArrowLeft size={17} />
              Back
            </Link>
            <Link to="/" className="hidden items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-green-700 lg:flex">
              <ArrowLeft size={17} />
              Back to website
            </Link>
            <p className="text-sm text-slate-500">
              Already registered?{' '}
              <Link to="/auth/login" className="font-bold text-green-700 hover:text-green-800">
                Sign in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl py-8 lg:my-auto lg:py-4">
            <div className="mb-7">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-green-700">
                Team registration
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#0B1220]">
                Create your club profile
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Enter the details of your team and primary contact.
              </p>
            </div>

            <div className="mb-6 flex items-center gap-4 rounded-xl border border-slate-200 p-3 sm:w-fit">
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-400 transition hover:border-green-500 hover:text-green-700"
                aria-label="Upload team logo"
              >
                {logoPreview ? (
                  <img src={logoPreview} alt="Team logo preview" className="h-full w-full object-cover" />
                ) : (
                  <ImagePlus size={24} />
                )}
              </button>
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleLogo}
                className="hidden"
              />
              <div className="pr-3">
                <p className="text-sm font-bold text-slate-800">Team logo</p>
                <p className="mt-1 text-xs text-slate-500">PNG, JPG or WEBP · 2 MB max</p>
              </div>
            </div>

            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-slate-700">
                Team name <span className="text-red-500">*</span>
                <div className="relative">
                  <Users className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="teamName"
                    value={form.teamName}
                    onChange={updateField}
                    className={`${fieldClass('teamName')} pl-11`}
                    placeholder="Faisalabad United"
                  />
                </div>
                {errors.teamName && <span className="mt-1 block text-xs font-normal text-red-500">{errors.teamName}</span>}
              </label>

              <label className="text-sm font-bold text-slate-700">
                Abbreviation
                <input
                  name="abbreviation"
                  value={form.abbreviation}
                  onChange={updateField}
                  className={`${fieldClass('abbreviation')} uppercase`}
                  placeholder="FUFC"
                  maxLength={6}
                />
              </label>

              <label className="text-sm font-bold text-slate-700">
                Team category <span className="text-red-500">*</span>
                <div className="relative">
                  <select
                    name="category"
                    value={form.category}
                    onChange={updateField}
                    className={`${fieldClass('category')} appearance-none pr-10`}
                  >
                    <option value="">Select category</option>
                    <option value="men">Men&apos;s team</option>
                    <option value="women">Women&apos;s team</option>
                    <option value="youth">Youth team</option>
                    <option value="mixed">Mixed / academy</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-[26px] text-slate-400" size={18} />
                </div>
                {errors.category && <span className="mt-1 block text-xs font-normal text-red-500">{errors.category}</span>}
              </label>

              <label className="text-sm font-bold text-slate-700">
                City <span className="text-red-500">*</span>
                <input
                  name="city"
                  value={form.city}
                  onChange={updateField}
                  className={fieldClass('city')}
                  placeholder="Faisalabad"
                />
                {errors.city && <span className="mt-1 block text-xs font-normal text-red-500">{errors.city}</span>}
              </label>

              <label className="text-sm font-bold text-slate-700">
                Founded year
                <input
                  name="foundedYear"
                  value={form.foundedYear}
                  onChange={updateField}
                  className={fieldClass('foundedYear')}
                  type="number"
                  min="1900"
                  max={new Date().getFullYear()}
                  placeholder="2026"
                />
              </label>

              <label className="text-sm font-bold text-slate-700">
                Coach name <span className="text-red-500">*</span>
                <div className="relative">
                  <UserRound className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="contactName"
                    value={form.contactName}
                    onChange={updateField}
                    className={`${fieldClass('contactName')} pl-11`}
                    placeholder="Full name"
                  />
                </div>
                {errors.contactName && <span className="mt-1 block text-xs font-normal text-red-500">{errors.contactName}</span>}
              </label>

              <label className="text-sm font-bold text-slate-700">
                Email address <span className="text-red-500">*</span>
                <div className="relative">
                  <Mail className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    className={`${fieldClass('email')} pl-11`}
                    type="email"
                    placeholder="club@example.com"
                  />
                </div>
                {errors.email && <span className="mt-1 block text-xs font-normal text-red-500">{errors.email}</span>}
              </label>

              <label className="text-sm font-bold text-slate-700">
                Phone number <span className="text-red-500">*</span>
                <div className="relative">
                  <Phone className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={updateField}
                    className={`${fieldClass('phone')} pl-11`}
                    type="tel"
                    placeholder="+92 300 1234567"
                  />
                </div>
                {errors.phone && <span className="mt-1 block text-xs font-normal text-red-500">{errors.phone}</span>}
              </label>

              <label className="text-sm font-bold text-slate-700">
                Password <span className="text-red-500">*</span>
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="password"
                    value={form.password}
                    onChange={updateField}
                    className={`${fieldClass('password')} pl-11`}
                    type="password"
                    placeholder="8 characters minimum"
                  />
                </div>
                {errors.password && <span className="mt-1 block text-xs font-normal text-red-500">{errors.password}</span>}
              </label>

              <label className="text-sm font-bold text-slate-700">
                Confirm password <span className="text-red-500">*</span>
                <div className="relative">
                  <ShieldCheck className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={updateField}
                    className={`${fieldClass('confirmPassword')} pl-11`}
                    type="password"
                    placeholder="Repeat password"
                  />
                </div>
                {errors.confirmPassword && <span className="mt-1 block text-xs font-normal text-red-500">{errors.confirmPassword}</span>}
              </label>
            </div>

            <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-slate-600">
              <input
                name="terms"
                type="checkbox"
                checked={form.terms}
                onChange={updateField}
                className="mt-1 h-4 w-4 rounded border-slate-300 accent-green-600"
              />
              <span>
                I confirm that I am authorised to register this team and agree to the{' '}
                <button type="button" className="font-bold text-green-700 hover:text-green-800">
                  terms and conditions
                </button>
                .
              </span>
            </label>
            {errors.terms && <p className="mt-1 text-xs text-red-500">{errors.terms}</p>}

            <button
              type="submit"
              className="mt-6 h-13 w-full rounded-lg bg-green-600 text-sm font-bold text-white shadow-[0_12px_24px_rgba(22,163,74,0.18)] transition hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/20 sm:h-14"
            >
              Submit team registration
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Register