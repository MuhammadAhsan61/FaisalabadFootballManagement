import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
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

const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')

const initialState = {
  clubName: '',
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
  const [state, setState] = useState(initialState)
  const [logoFile, setLogoFile] = useState(null)
  const [logoPreview, setLogoPreview] = useState('')
  const [processing, setIsProcessing] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const logoInputRef = useRef(null)
  const fieldClass = 'mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-500/10'

  useEffect(() => {
    if (!logoPreview) return undefined
    return () => URL.revokeObjectURL(logoPreview)
  }, [logoPreview])

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setState((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSubmitError('')
  }

  const handleLogo = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setSubmitError('Choose a PNG, JPG, or WEBP image')
      event.target.value = ''
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setSubmitError('Logo must be 2 MB or smaller')
      event.target.value = ''
      return
    }

    setLogoFile(file)
    setLogoPreview(URL.createObjectURL(file))
    setSubmitError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const { clubName, category, city, contactName, email, phone, password, confirmPassword, terms } = state
    if (!clubName.trim()) return setSubmitError('Enter the club name')
    if (!category) return setSubmitError('Select a club category')
    if (!city.trim()) return setSubmitError('Enter the club city')
    if (!contactName.trim()) return setSubmitError('Enter the coach name')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setSubmitError('Enter a valid email address')
    }
    if (!phone.trim()) return setSubmitError('Enter a contact number')
    if (password.length < 8) return setSubmitError('Use at least 8 characters')
    if (password !== confirmPassword) return setSubmitError('Passwords do not match')
    if (!terms) return setSubmitError('Accept the terms to continue')

    const formData = new FormData()
    Object.entries({
      clubName: state.clubName,
      abbreviation: state.abbreviation,
      category: state.category,
      city: state.city,
      foundedYear: state.foundedYear,
      contactName: state.contactName,
      email: state.email,
      phone: state.phone,
      password: state.password,
      terms: String(state.terms),
    }).forEach(([name, value]) => formData.append(name, value))
    if (logoFile) formData.append('logo', logoFile)

    setIsProcessing(true)
    setSubmitError('')

    axios.post(`${apiUrl}/auth/register-club`, formData)
      .then(() => setSubmitted(true))
      .catch((error) => {
        setSubmitError(error.response?.data?.message || 'Unable to submit registration. Please try again.')
      })
      .finally(() => setIsProcessing(false))
  }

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
            Your application for <strong>{state.clubName}</strong> has been submitted.
            We will review the details and contact you at {state.email} in 2 days.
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
              Register your club.{' '}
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
                Club registration
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#0B1220]">
                Create your club profile
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Enter the details of your club and coach.
              </p>
            </div>

            <div className="mb-6 flex items-center gap-4 rounded-xl border border-slate-200 p-3 sm:w-fit">
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-400 transition hover:border-green-500 hover:text-green-700"
                aria-label="Upload club logo"
              >
                {logoPreview ? (
                  <img src={logoPreview} alt="Club logo preview" className="h-full w-full object-cover" />
                ) : (
                  <ImagePlus size={24} />
                )}
              </button>
              <input
                ref={logoInputRef}
                type="file"
                name="logo"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleLogo}
                className="hidden"
              />
              <div className="pr-3">
                <p className="text-sm font-bold text-slate-800">Club logo</p>
                <p className="mt-1 text-xs text-slate-500">PNG, JPG or WEBP · 2 MB max</p>
              </div>
            </div>

            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-slate-700">
                Club name <span className="text-red-500">*</span>
                <div className="relative">
                  <Users className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="clubName"
                    value={state.clubName}
                    onChange={handleChange}
                    className={`${fieldClass} pl-11`}
                    placeholder="Faisalabad United"
                  />
                </div>
              </label>

              <label className="text-sm font-bold text-slate-700">
                Abbreviation
                <input
                  name="abbreviation"
                  value={state.abbreviation}
                  onChange={handleChange}
                  className={`${fieldClass} uppercase`}
                  placeholder="FUFC"
                  maxLength={6}
                />
              </label>

              <label className="text-sm font-bold text-slate-700">
                Club category <span className="text-red-500">*</span>
                <div className="relative">
                  <select
                    name="category"
                    value={state.category}
                    onChange={handleChange}
                    className={`${fieldClass} appearance-none pr-10`}
                  >
                    <option value="">Select category</option>
                    <option value="men">Men&apos;s club</option>
                    <option value="women">Women&apos;s club</option>
                    <option value="youth">Youth club</option>
                    <option value="mixed">Mixed / academy</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-[26px] text-slate-400" size={18} />
                </div>
              </label>

              <label className="text-sm font-bold text-slate-700">
                City <span className="text-red-500">*</span>
                <input
                  name="city"
                  value={state.city}
                  onChange={handleChange}
                  className={fieldClass}
                  placeholder="Faisalabad"
                />
              </label>

              <label className="text-sm font-bold text-slate-700">
                Founded year
                <input
                  name="foundedYear"
                  value={state.foundedYear}
                  onChange={handleChange}
                  className={fieldClass}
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
                    value={state.contactName}
                    onChange={handleChange}
                    className={`${fieldClass} pl-11`}
                    placeholder="Full name"
                  />
                </div>
              </label>

              <label className="text-sm font-bold text-slate-700">
                Email address <span className="text-red-500">*</span>
                <div className="relative">
                  <Mail className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="email"
                    value={state.email}
                    onChange={handleChange}
                    className={`${fieldClass} pl-11`}
                    type="email"
                    placeholder="club@example.com"
                  />
                </div>
              </label>

              <label className="text-sm font-bold text-slate-700">
                Phone number <span className="text-red-500">*</span>
                <div className="relative">
                  <Phone className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="phone"
                    value={state.phone}
                    onChange={handleChange}
                    className={`${fieldClass} pl-11`}
                    type="tel"
                    placeholder="+92 300 1234567"
                  />
                </div>
              </label>

              <label className="text-sm font-bold text-slate-700">
                Password <span className="text-red-500">*</span>
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="password"
                    value={state.password}
                    onChange={handleChange}
                    className={`${fieldClass} pl-11`}
                    type="password"
                    placeholder="8 characters minimum"
                  />
                </div>
              </label>

              <label className="text-sm font-bold text-slate-700">
                Confirm password <span className="text-red-500">*</span>
                <div className="relative">
                  <ShieldCheck className="absolute left-4 top-[26px] text-slate-400" size={18} />
                  <input
                    name="confirmPassword"
                    value={state.confirmPassword}
                    onChange={handleChange}
                    className={`${fieldClass} pl-11`}
                    type="password"
                    placeholder="Repeat password"
                  />
                </div>
              </label>
            </div>

            <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-slate-600">
              <input
                name="terms"
                type="checkbox"
                checked={state.terms}
                onChange={handleChange}
                className="mt-1 h-4 w-4 rounded border-slate-300 accent-green-600"
              />
              <span>
                I confirm that I am authorised to register this club and agree to the{' '}
                <span className="font-bold text-green-700">
                  terms and conditions
                </span>
                .
              </span>
            </label>

            {submitError && (
              <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={processing}
              className="mt-6 h-13 w-full rounded-lg bg-green-600 text-sm font-bold text-white shadow-[0_12px_24px_rgba(22,163,74,0.18)] transition hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/20 disabled:cursor-not-allowed disabled:opacity-60 sm:h-14"
            >
              {processing ? 'Submitting registration...' : 'Submit club registration'}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Register